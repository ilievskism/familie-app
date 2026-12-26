// Bare iPhone-Hjem. Behold bildestrømmen, kortrekkefølgen og alle trykkmålene fra familienettet.
// Stilarket følger dokumentet når sanntidsoppdateringer erstatter innholdet.
const css = `
  @media (max-width: 899px) {
    html .wrap { padding-top: 4px; }
    html .hello { padding: 0 0 12px; }
    html .hello .planetmark { display: none; }
    html .hello h1 { font-size: 26px; letter-spacing: -.6px; }
    html .hello .sub { margin-top: 3px; }
    html .quick { padding: 8px 10px 8px 14px; margin-bottom: 10px; border-radius: 18px; }
    html .quick .qrow { margin-top: 0; }
    html .missionbar {
      border-radius: 18px; border: 1px solid var(--line); background: var(--card);
      margin: 0 0 10px; padding: 4px;
    }
    html .missionbar button {
      min-width: 0; min-height: 54px; margin: 0; padding: 4px 2px;
      box-shadow: none; border: 0; background: transparent; overflow-wrap: anywhere;
    }
    html .missionbar button[data-act="gofocus"] { background: var(--mine); border-radius: 14px; }
    html .missionbar svg { width: 20px; height: 20px; }
    html .missionbar b { margin-top: 2px; }
    html .nexts {
      margin: 0 0 14px; padding: 0; white-space: normal; overflow: hidden;
      border-radius: 20px; border: 1px solid var(--line); background: var(--card);
    }
    html .nexts .next {
      display: flex; width: 100%; min-height: 48px; margin: 0; padding: 7px 12px;
      border: 0; border-radius: 0; box-shadow: none; background: transparent; text-align: left;
    }
    html .nexts .next + .next { border-top: 1px solid var(--line); }
    html .nexts .next:first-child { background: var(--mine); padding-block: 11px; color: var(--ink); }
    html .nexts .next:first-child b { display: block; font-size: 17px; font-weight: 750; }
    html .nexts .next > span:last-child { flex: 1; overflow-wrap: anywhere; }
    html .nexts .next:active, html .missionbar button:active { opacity: .65; }
  }
`;

export const homeLayout = `
  (function () {
    var style = document.createElement('style');
    style.textContent = ${JSON.stringify(css)};
    document.documentElement.appendChild(style);
  })();
  true;
`;
