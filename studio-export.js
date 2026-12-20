import {webKits} from "./studio-kits"
import {netKits} from "./studio-net-kits"
const flask=`import unittest
from app import app

class Routes(unittest.TestCase):
    def test_seats(self):
        client = app.test_client()
        for n, free in [(0,8), (3,5), (8,0)]:
            r = client.get("/seats", query_string={"aboard": n})
            self.assertEqual(r.status_code, 200)
            self.assertEqual(r.json, {"free": free})
        for n in ["bad", -1, 9]:
            self.assertEqual(client.get("/seats", query_string={"aboard": n}).status_code, 400)
        self.assertEqual(client.get("/seats").status_code, 400)
        self.assertEqual(client.post("/seats").status_code, 405)
`
const fastapi=`import unittest
from fastapi.testclient import TestClient
from main import app

class Requests(unittest.TestCase):
    def test_contract(self):
        with TestClient(app) as client:
            for n in [1, 8, 9]:
                r = client.post("/check", json={"party": n})
                self.assertEqual(r.status_code, 200)
                self.assertEqual(r.json(), {"fits": n <= 8})
            for data in [{}, {"party": 0}, {"party":"bad"}]:
                self.assertEqual(client.post("/check",json=data).status_code,422)
            self.assertIn("post",client.get("/openapi.json").json()["paths"]["/check"])
`
const torch=`import torch

def train_step(a, y, w, b):
    features = torch.tensor(a, dtype=torch.float32).reshape(-1, 1)
    target = torch.tensor(y, dtype=torch.float32).reshape(-1, 1)
    model = torch.nn.Linear(1, 1)
    with torch.no_grad():
        model.weight.fill_(w)
        model.bias.fill_(b)
    optimizer = torch.optim.SGD(model.parameters(), lr=0.01)
    optimizer.zero_grad()
    loss = ((model(features) - target) ** 2).mean()
    loss.backward()
    optimizer.step()
    return [model.weight.item(), model.bias.item()]
`
const keras=`import tensorflow as tf
from tensorflow import keras

def train_step(a, y, w, b):
    features = tf.reshape(tf.constant(a,dtype=tf.float32), (-1, 1))
    target = tf.reshape(tf.constant(y,dtype=tf.float32), (-1, 1))
    model = keras.Sequential([keras.Input(shape=(1,)), keras.layers.Dense(1)])
    model.set_weights([tf.constant([[w]],tf.float32).numpy(), tf.constant([b],tf.float32).numpy()])
    model.compile(optimizer=keras.optimizers.SGD(0.01),loss="mse")
    model.train_on_batch(features, target)
    return [float(t.item()) for t in model.get_weights()]
`
const native=`import unittest
from native_model import train_step

class Gradient(unittest.TestCase):
    def test_whole_batch(self):
        for a, y, w, b in [([1,2,3], [3,5,7], 1, 0), ([0,1], [2,0], -1, 1)]:
            e = [w*v + b - t for v,t in zip(a,y)]
            target = [w-.02*sum(v*d for v,d in zip(a,e))/len(a), b-.02*sum(e)/len(a)]
            result = train_step(a,y,w,b)
            self.assertEqual(len(result), 2)
            for actual,expected in zip(result,target):
                self.assertAlmostEqual(actual,expected,places=5)
`
export function trainingFiles(id){
 return id==="studio18"||id==="studio19"?{"native_model.py":id==="studio18"?torch:keras,"test_training.py":native,
 "Experiment.txt":"Run python -m unittest -v test_training to compare a real optimizer with the hand-calculated update. Double the learning rate in native_model.py, predict which checks change, then update the hand calculation and rerun."}:{}
}
export function extendKits(kits){
 webKits(kits)
 netKits(kits)
 const tests=[
  flask,fastapi,
  `import unittest, torch
from demand import model
class Future(unittest.TestCase):
    def test_prediction(self):
        with torch.no_grad():
            self.assertAlmostEqual(model(torch.tensor([[5.]])).item(),11.,delta=.12)
`,
  `import unittest, tensorflow as tf
from training import model
class Future(unittest.TestCase):
    def test_prediction(self):
        pred=model(tf.constant([[6.]]),training=False)
        self.assertAlmostEqual(float(pred.numpy().item()),13.,delta=.2)
`,
  `import unittest
import matplotlib
matplotlib.use("Agg")
from trend import ax
class Figure(unittest.TestCase):
    def test_traces(self):
        self.assertEqual([line.get_label() for line in ax.lines],["Solar","Demand"])
        self.assertEqual(ax.get_ylabel(),"Power (kW)")
        self.assertEqual(ax.get_xlabel(),"Hour")
        self.assertEqual(list(ax.lines[0].get_ydata()),[1,4,7,5,2])
        self.assertIsNotNone(ax.get_legend())
`,
  `import unittest
from interactive import fig
class Chart(unittest.TestCase):
    def test_trace(self):
        self.assertEqual(fig.data[0].mode,"lines+markers")
        self.assertEqual(list(fig.data[0].y),[2,5,8,6])
        self.assertTrue(fig.layout.xaxis.rangeslider.visible)
        self.assertIn("%{y}",fig.data[0].hovertemplate)
`
 ]
 tests.forEach((code,i)=>{
  const files=kits[15+i].files
  files["test_project.py"]=code
  files["README.md"]+="\nBuild on your computer. Install requirements in an isolated environment. Run python -m unittest -v test_project here. Change a boundary, predict the result and rerun.\n"
  if(i===1)files["requirements.txt"]+="\nhttpx\n"
 })
}
