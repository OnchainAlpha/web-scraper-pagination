# Web scraper pagination simulator

**[Try the live demo →](https://onchainalpha.github.io/web-scraper-pagination/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Four pages hold twelve rows but only **eight distinct products**. Compare two ways to handle price changes when a product appears again.

![Page one shows the first three products and a marker for page two.](preview.png)

## Try it in your browser

1. Select **Next page**. K3 appears at $7 after an earlier $8 listing, so six rows produce five products.
2. Turn on **Keep latest price**. The pen switches to $7 and its source moves to P2.
3. Choose **Read all pages**. Four repeated IDs leave eight unique products.

The model rebuilds the catalog from page one through the selected page, indexing each record by its product ID. The first occurrence sets the order. The latest-price option replaces the stored price and source on each repeat. A null next-page marker ends the example.

These four catalog pages and their prices are fictional. All data is bundled locally. No crawler runs and no external page is requested.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { collectPages } = require("./model.js");
const result = collectPages(4, true);
console.log(result.catalog.length, result.repeated); // 8 4
```

[Download the demo](https://github.com/OnchainAlpha/web-scraper-pagination/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The example runs offline and needs no API key or package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20web-scraper-pagination) to request access. Mention `web-scraper-pagination` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
