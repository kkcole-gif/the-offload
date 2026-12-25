# the-offload.com, studio site

One page. No build step. Deploy the same way as the Agency site: a public GitHub repository, every file at the root, Pages from main, custom domain the-offload.com, then at Squarespace the four A records (185.199.108.153, .109.153, .110.153, .111.153) and a www CNAME to kkcole-gif.github.io.

Every value the site waits on (checkout links, the Beehiiv list address, the Amazon tag, the partner link) goes in assets/config.js. Buyer pages live under /k/ and are hidden from search engines.
