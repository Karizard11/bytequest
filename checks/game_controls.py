"""Playwright interactions shared by standalone and Android checks."""

def choose_picker(page, selector, value=None, *, index=None, label=None):
    picker = page.locator(selector).first
    if index is None:
        index = picker.evaluate("""(menu, target) => menu.options.findIndex(option =>
            target.label == null ? option.value === target.value : option.label === target.label)
        """, dict(value=value, label=label))
    assert index >= 0, (selector, value, label)
    trigger = picker.locator('button[aria-haspopup]')
    if trigger.count():
        trigger.click()
        page.locator('.questSheet[open] .questChoices button').nth(index).click()
    else:
        picker.locator('button').nth(index).click()


def editor_text(page, selector):
    return page.locator(selector).first.evaluate('field => field.value ?? field.innerText')
