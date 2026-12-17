# Food Delivery App

CI/CD Experiment 8 explores how GitHub Actions packages and verifies a static website.

Open index.html to add pizza and burgers to the cart, remove items and place a simulated order. No payments or real orders are processed.

## Build and verify

Push to main or run Food Delivery CI Pipeline from Actions. The workflow checks the files, creates Food-Delivery-App.zip, uploads Food-Delivery-Build with seven-day retention and downloads it for comparison. Extract both ZIP layers to run the downloaded site.

## Local experiment

[Report](lab/Experiment-8.pdf) · [First build](lab/v1.zip) · [Second build](lab/v2.zip)

The second build changes the menu heading. To repeat the browser checks with Python, Playwright and Chromium installed, run these commands from lab in a Bash terminal.

```bash
unzip v1.zip -d v1
unzip v2.zip -d v2
python -m http.server 8765 --bind 127.0.0.1
```

In a second terminal in lab, run `python test.py`.

![Cart with pizza and burger](lab/cart.png)
