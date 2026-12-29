// Makes hub/awards.html at deploy time (firebase.json runs it): the hub page itself, with the awards title and picture for link previews.
const fs=require("fs"),path=require("path"),hub=path.join(__dirname,"hub");
let s=fs.readFileSync(path.join(hub,"index.html"),"utf8");
const title="<title>Puck Drop League Hub</title>";
if(s.split(title).length!==2)throw new Error("hub/index.html title not found, so hub/awards.html can't be made");
const d="The trophy winners and the First and Second All-Star Teams.",img="https://nhl-27-connected-franchise.web.app/hub/awards/preview.png";
s=s.replace(title,()=>`<title>NHL 27 Awards</title>
<meta name="description" content="${d}">
<meta property="og:type" content="website">
<meta property="og:title" content="NHL 27 Awards">
<meta property="og:description" content="${d}">
<meta property="og:image" content="${img}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="NHL 27 Awards">
<script>if(!location.hash)history.replaceState(null,"",location.pathname+location.search+"#awards")</script>`);
fs.writeFileSync(path.join(hub,"awards.html"),s);
