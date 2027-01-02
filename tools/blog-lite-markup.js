// Простая разметка для пачек статей: строки "! " (коротко), "## id Заголовок", "| a | b" (таблица),
// "* " и "1. " (списки), "? Вопрос? | Ответ", [текст](ссылка); остальные строки это абзацы.
const link = (s) => s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
const cells = (l) => l.slice(1).split('|').map((c) => link(c.trim()));

module.exports = (text) => {
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  const out = [];
  for (let i = 0; i < lines.length;) {
    const take = (rx) => { const got = []; while (i < lines.length && rx.test(lines[i])) got.push(lines[i++]); return got; };
    const l = lines[i];
    if (l.startsWith('! ')) {
      out.push('<div class="blog-tldr"><h3>Коротко (TL;DR)</h3><ul>\n' + take(/^! /).map((x) => '<li>' + link(x.slice(2)) + '</li>').join('\n') + '\n</ul></div>');
    } else if (l.startsWith('## ')) {
      const [, id, title] = /^## (\S+) (.+)$/.exec(l);
      out.push('<h2 id="' + id + '">' + title + '</h2>'); i++;
    } else if (l.startsWith('|')) {
      const rows = take(/^\|/).map(cells);
      out.push('<div class="blog-table"><table>\n<thead><tr>' + rows[0].map((c) => '<th>' + c + '</th>').join('') + '</tr></thead>\n<tbody>\n'
        + rows.slice(1).map((r) => '<tr>' + r.map((c) => '<td>' + c + '</td>').join('') + '</tr>').join('\n') + '\n</tbody>\n</table></div>');
    } else if (l.startsWith('* ')) {
      out.push('<ul>\n' + take(/^\* /).map((x) => '<li>' + link(x.slice(2)) + '</li>').join('\n') + '\n</ul>');
    } else if (/^\d+\. /.test(l)) {
      out.push('<ol>\n' + take(/^\d+\. /).map((x) => '<li>' + link(x.replace(/^\d+\. /, '')) + '</li>').join('\n') + '\n</ol>');
    } else if (l.startsWith('? ')) {
      const k = l.indexOf('|');
      out.push('<p><strong>' + l.slice(2, k).trim() + '</strong> ' + link(l.slice(k + 1).trim()) + '</p>'); i++;
    } else {
      out.push('<p>' + link(l) + '</p>'); i++;
    }
  }
  return '\n' + out.join('\n') + '\n';
};
