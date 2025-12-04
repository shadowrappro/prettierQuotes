import puppeteer from "puppeteer";

const browser = await puppeteer.launch({
  headless: false,
  slowMo: 100,
  defaultViewport: null,
});

const page = await browser.newPage();

let quotes = [];

for (let i = 1; i <= 10; i++) {
  const url = `https://quotes.toscrape.com/page/${i}/`;

  await page.goto(url);

  const data = await page.evaluate(() => {
    const elements = document.querySelectorAll(".quote");

    return Array.from(elements).map((el) => {
      const title = el.querySelector(".text")?.innerText.trim() || "";
      const author = el.querySelector(".author")?.innerText.trim() || "";
      const tags = Array.from(el.querySelectorAll(".tag")).map((t) =>
        t.innerText.trim()
      );

      return { title, author, tags };
    });
  });

  quotes = [...quotes, ...data];
}

await browser.close();

console.log("Mana teacher o'g'irlangan quotlar 😄:", quotes);