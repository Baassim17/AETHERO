const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  console.log('Navigating to http://localhost:3000/about...');
  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle2' });

  // wait 5 seconds for animations to settle
  await new Promise(r => setTimeout(r, 5000));

  const visibilityData = await page.evaluate(() => {
    const elements = document.querySelectorAll('.gsap-reveal, .gsap-reveal-header, .word');
    const data = [];
    elements.forEach(el => {
      const style = window.getComputedStyle(el);
      if (style.visibility === 'hidden' || style.opacity === '0') {
          data.push({
            tagName: el.tagName,
            className: el.className,
            opacity: style.opacity,
            visibility: style.visibility,
            textContent: el.textContent.trim().substring(0, 30)
          });
      }
    });
    return data;
  });

  console.log('Hidden elements on /about BEFORE scroll:', visibilityData.length);
  if (visibilityData.length > 0) {
      console.log('Sample of hidden elements BEFORE scroll:', visibilityData.slice(0, 10));
  }
  
  // scroll to bottom slowly
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      let distance = 100;
      let timer = setInterval(() => {
        let scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          resolve();
        }
      }, 100);
    });
  });

  await new Promise(r => setTimeout(r, 2000));
  
  const visibilityDataAfter = await page.evaluate(() => {
    const elements = document.querySelectorAll('.gsap-reveal, .gsap-reveal-header, .word');
    const data = [];
    elements.forEach(el => {
      const style = window.getComputedStyle(el);
      if (style.visibility === 'hidden' || style.opacity === '0') {
          data.push({
            tagName: el.tagName,
            className: el.className,
            opacity: style.opacity,
            visibility: style.visibility,
            textContent: el.textContent.trim().substring(0, 30)
          });
      }
    });
    return data;
  });

  console.log('Hidden elements on /about AFTER scroll:', visibilityDataAfter.length);
  if (visibilityDataAfter.length > 0) {
      console.log('Sample of hidden elements AFTER scroll:', visibilityDataAfter.slice(0, 10));
  }

  await browser.close();
})();