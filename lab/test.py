from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox'])
 for v in (1,2):
  page=b.new_page(viewport={'width':900,'height':880})
  page.goto(f"http://localhost:8765/v{v}/index.html")
  assert page.is_disabled('#place')
  for name in ['Pizza','Burger','Pizza']:page.click('[data-item='+name+']')
  assert page.inner_text('#total')=='Total ₹620'
  page.locator('#items button').first.click()
  assert page.inner_text('#total')=='Total ₹370'
  if v==2:page.screenshot(path='cart.png')
  page.click('#place')
  assert page.is_disabled('#place') and 'successfully! Total ₹370' in page.inner_text('#message')
  print(v,'PASS')
