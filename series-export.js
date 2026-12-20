// These checks travel with the learner's ZIP. No web server or database
// service is needed for either Django exercise.
export const departureTests=`"""Run python -m unittest test_departures in the folder with manage.py."""
import json
import unittest
import manage
import django
from django.test import RequestFactory
from django.urls import resolve

django.setup()


class Departures(unittest.TestCase):
    def test_route_and_query(self):
        for query, port in [({}, "Harbor"), ({"port": "North Pier"}, "North Pier")]:
            with self.subTest(query=query):
                request = RequestFactory().get("/departures/", query)
                response = resolve(request.path).func(request)
                self.assertEqual(response.status_code, 200)
                self.assertEqual(json.loads(response.content), {"port": port, "time": "18:00"})
`
export const modelExample=`from django.db import models

class Trip(models.Model):
    name = models.CharField(max_length=80)
    party = models.PositiveSmallIntegerField()

    class Meta:
        app_label = "harbor"`
const setup=`import django
from django.conf import settings
from django.test import RequestFactory
from urllib.parse import urlencode

settings.configure(SECRET_KEY="local-test", DATABASES={
    "default": {"ENGINE": "django.db.backends.sqlite3", "NAME": ":memory:"}
})
django.setup()


def as_request(row):
    factory = RequestFactory()
    route = row["path"] + "?" + urlencode(row["query"])
    request = factory.post(route, row["form"]) if row["method"] == "POST" else factory.get(route)
    return dict(path=request.path, method=request.method,
                query=request.GET.dict(), form=request.POST.dict())
`
const modelTest=`
from django.db import connection
from trip import Trip


class Persistence(unittest.TestCase):
    def test_round_trip(self):
        with connection.schema_editor() as editor:
            editor.create_model(Trip)
        try:
            saved = Trip.objects.create(name="Jo", party=3)
            trip = Trip.objects.get(pk=saved.pk)
            self.assertEqual((trip.name, trip.party), ("Jo", 3))
        finally:
            with connection.schema_editor() as editor:
                editor.delete_model(Trip)
`
const testSource=`import json
import math
from pathlib import Path
import runpy
from tempfile import TemporaryDirectory
import unittest

root = Path(__file__).resolve().parent
solutions = [*root.glob("Part-*-Solution.py"), *root.glob("Check.py")]
if len(solutions) != 1:
    raise RuntimeError("Keep one exported solution next to this test.")


def same(a, b):
    if hasattr(a, 'tolist'):
        a = a.tolist()
    if type(b) in (int, float):
        return type(a) in (int, float) and math.isclose(a, b, rel_tol=1e-6, abs_tol=1e-5)
    if isinstance(b, list):
        return isinstance(a, (list, tuple)) and len(a) == len(b) and all(same(x, y) for x, y in zip(a, b))
    if isinstance(b, dict):
        return isinstance(a, dict) and a.keys() == b.keys() and all(same(a[k], b[k]) for k in b)
    return type(a) == type(b) and a == b


class Solution(unittest.TestCase):
    def test_scenarios(self):
        cases = json.loads((root / "Scenarios.json").read_text(encoding="utf8"))
        expected = json.loads((root / "Expected.json").read_text(encoding="utf8"))
        self.assertEqual(len(cases), len(expected))
        for i, (x, want) in enumerate(zip(cases, expected), 1):
            with self.subTest(scenario=i), TemporaryDirectory() as folder:
                if kind == "script":
                    result = runpy.run_path(str(solutions[0]), init_globals={"x": x})["result"]
                    self.assertTrue(same(result, want), (result, want))
                    continue
                solve = runpy.run_path(str(solutions[0]))[entry]
                if kind == "data":
                    path = Path(folder) / "readings.csv"
                    path.write_text(x, encoding="utf8")
                    x = str(path)
                elif kind == "folder":
                    for name, text in x.items():
                        if name in ("", ".", "..") or name != Path(name).name:
                            raise ValueError("Use a plain filename")
                        (Path(folder) / name).write_text(text, encoding="utf8")
                    x = folder
                elif kind == "django":
                    x = as_request(x)
                got = solve(x)
                self.assertTrue(same(got, want), f"Expected {want!r}, got {got!r}")
`
import {trainingFiles} from "./studio-export"
export function seriesFiles(lab){
 const django=lab.series==="studio15",model=django&&lab.chapter===6
 const dependency={studio10:"pvlib",studio11:"scikit-learn",studio15:"Django",studio16:"Flask",studio17:"fastapi",studio18:"numpy\ntorch",studio19:"numpy\ntensorflow"}[lab.series]
 return {
  ...trainingFiles(lab.series),
  "Expected.json":JSON.stringify(lab.expected,null,2),
  "Run tests.txt":"Use a fresh Python 3 environment in this directory.\n"+(dependency?"python -m pip install -r requirements.txt\n":"")+"python -m unittest discover -v\n"+
    (django?"The test builds real Django requests and passes their values to the requested function. "+(model?"Edit trip.py to try the model with a temporary SQLite database.":""):""),
  "test_solution.py":(django?setup+"\n":"")+"entry = "+JSON.stringify(lab.entry||"solve")+"\nkind = "+JSON.stringify(django?"django":lab.kind)+"\n"+testSource+(model?modelTest:""),
  ...(model?{"trip.py":modelExample}:{}),
  ...(dependency?{"requirements.txt":dependency+"\n"}:{})
 }
}
