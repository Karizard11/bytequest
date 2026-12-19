import React from "react";
import { renderToStaticMarkup } from "react-dom/server.browser";
import { transform } from "sucrase";
self.runReact = (code) => {
  const js = transform(code, { transforms: ["jsx"], production: true }).code;
  const component = new Function(
    "React",
    '"use strict";' + js + "\nreturn Counter;",
  )(React);
  return [0, 1, 3].map((count) =>
    renderToStaticMarkup(React.createElement(component, { count })).slice(
      0,
      500,
    ),
  );
};
