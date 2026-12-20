"""Enter the first lesson through the fresh-profile arrival scene."""
def start_python(page):
    page.click("#ignite")
    page.click("#depart")
    page.click("#begin")
    page.wait_for_selector("#predict")
