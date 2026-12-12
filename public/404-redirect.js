const path = location.pathname + location.search + location.hash;
sessionStorage.setItem("redirect", path);
location.replace("/index.html");
