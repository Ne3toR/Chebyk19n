/* Approved Figma text and grouping. UI photos use isolated image assets;
   all editorial sections, headings, comparisons and actions are HTML. */
const nativeCaseHTML = (() => {
 const sectionNames = {'task':'Задача','research':'Исследование','solution':'Решение','screens':'Экраны','results':'Итоги','checks':'Что проверить'};
 const h = s=>String(s??'').replace(/[&<>"']/g,v=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[v]));
 const validLink = href => typeof href==='string' && /^https?:\/\//i.test(href);
 const cssSize = n=>[12,14,16,18,20,24,28,32,36,40,44,48,60].filter(v=>v<=n).at(-1)||12;
 const uiAlts={
   '224:6':'Экран подбора по цели в Arvo', '224:11':'Варианты для сравнения в Arvo', '224:16':'Экран подтверждения покупки в Arvo',
   '224:42':'Вход в ИИ-подборку', '224:47':'Объяснение рекомендации в анкете',
   '224:91':'Дашборд руководителя в Statum', '224:97':'Проектная доска в Statum', '261:10':'Рабочий мессенджер Statum',
   '274:10':'Два уровня рейтинга и классы транспорта в RUSH', '224:120':'Путь до самоката в RUSH',
   '224:125':'Сравнение моделей на парковке в RUSH','224:130':'Карточка выбранного самоката в RUSH'
 };
 function text(t,section){
  const [, ,name,source,size,family,style,color,align,url]=t;
  if(!source || source.trim()===sectionNames[section])return '';
  const n=cssSize(size), strong=/semibold|bold|medium/i.test(style||'');
  const label=/заголовок|подзаголовок|название|этап|вариант|^вывод$/i.test(name);
  const title=n>=24 || label && strong && n>=16;
  const classes=['nf-text','nf-size-'+n];
  if(/^leporid$/i.test(family||''))classes.push('nf-display');
  if(/IBM Plex Mono/i.test(family||''))classes.push('nf-mono');
  if(strong)classes.push('nf-strong');
  if(color&&color[0]>56&&color[0]<170)classes.push('nf-secondary');
  if(source.trim()==='Бенчмарк + CJM')classes.push('nf-method-label');
  if(align==='CENTER')classes.push('nf-centered');
  const content=h(source.trim()), links=validLink(url)?'<a class="nf-inline-link" href="'+h(url)+'" target="_blank" rel="noopener noreferrer">'+content+'</a>':content;
  if(title)return '<'+(n>=24?'h3':'h4')+' class="'+classes.join(' ')+'">'+links+'</'+(n>=24?'h3':'h4')+'>';
  return source.trim().split(/\n\s*\n/).map(x=>'<p class="'+classes.join(' ')+'">'+(validLink(url)?links:h(x).replaceAll('\n','<br>'))+'</p>').join('');
 }
 function width(n){
  return n[1]==='I'?n[5]:n[1]==='F'?n[5]:null;
 }
 function containsImage(n){
  return n[1]==='I'||(n[1]==='F'&&n[4].some(containsImage));
 }
 function image(n){
  if(!uiAlts[n[0]])return '';
  const pic='<img class="nf-ui-image" src="assets/ui-'+n[0].replace(':','-')+(n[0]==='224:120'?'-rev':'')+'.webp" width="'+n[5]+'" height="'+n[6]+'" alt="'+h(uiAlts[n[0]])+'" loading="lazy" decoding="async">';
  return ["224:42","224:47"].includes(n[0])?'<div class="ai-shot">'+pic+'</div>':pic;
 }
 function table(n){
  const [head,...rows]=n[4].map(row=>row[4].filter(z=>z[1]==='T').map(z=>z[3]));
  if(!head?.length)return '';
  const td=t=>t==='✓'?'<span class="nf-tick" aria-label="Шаг отмечен">✓</span>':t==='—'?'<span class="nf-dash" aria-label="Отдельный шаг не отмечен">—</span>':h(t);
  return '<div class="nf-table-scroll" role="region" aria-label="Сравнение сервисов" tabindex="0"><table class="nf-table"><caption class="sr-only">Этапы покупки в четырёх сервисах</caption><thead><tr>'+head.map(x=>'<th scope="col">'+h(x.replace('‑','-'))+'</th>').join('')+'</tr></thead><tbody>'+rows.map(v=>'<tr><th scope="row">'+h(v[0])+'</th>'+v.slice(1).map(x=>'<td>'+td(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="nf-table-key">Галочка отмечает шаг на схеме; прочерк означает, что отдельный шаг не отмечен.</p>';
 }
 function node(n,section,depth=0){
  if(n[1]==='T')return text(n,section);
  if(n[1]==='I')return image(n);
  if(n[0]==='224:182')return table(n);
  const [id,,name,mode,kids,,fill,radius]=n;
  const entries = kids.map(c=>[c,node(c,section,depth+1)]).filter(x=>x[1]);
  if(!entries.length)return '';
  const xs=entries.map(e=>e[0]);
  const card=fill&&radius&&fill[0]>=235&&fill[0]<255;
  const fig=xs.length===2&&xs.filter(containsImage).length===1&&xs.some(c=>/Что видно на экране/.test(c[2]));
  const row=mode==='HORIZONTAL'&&xs.length>1;
  const group=['nf-group',row?'nf-row':'nf-column'];
  if(row&&xs.some(z=>z[1]==='T'))group.push('nf-key-row');
  if(id==='192:51')group.push('nf-methods');
  if(id==='218:2')group.push('nf-statum-benchmark');
  if(id==='265:2')group.push('nf-rush-entry-points');
  if(card)group.push('nf-card');
  if(fig)group.push('nf-figure',row?'nf-figure-split':'nf-figure-stack');
  if(/Заголовок с разделителем|Карточка \/ Заголовок/.test(name))group.push('nf-ruled-heading');
  if((depth===0&&/Исследование · вёрстка|Что проверить/.test(name))||name.includes('Аналитические материалы'))group.push('nf-artifact');
  if(/^Заголовок раздела/.test(name))group.push('nf-section-subhead');
  if(name==='Экраны проекта')group.push('nf-screens');
  if(xs.length===1&&!card&&!fig&&group.length===2)return entries[0][1];
  const weights=xs.map(c=>width(c)).filter(x=>typeof x==='number'&&x>=90);
  const columnLayout=row&&weights.length===xs.length
    ?weights.map(x=>'minmax(0,'+Math.max(1,Math.round(x/8))+'fr)').join(' ')
    :row&&xs.length===2&&xs[0][1]==='T'?'minmax(100px,1fr) minmax(0,2.4fr)':row?'repeat('+xs.length+',minmax(0,1fr))':'';
  const columns=row?' style="--nf-cols:'+columnLayout+'"':'';
  const media=entries.map(([c,body])=>fig&&!containsImage(c)?'<figcaption class="nf-caption">'+body+'</figcaption>':body).join('');
  const tag=fig?'figure':'div';
  return '<'+tag+' class="'+group.join(' ')+'"'+columns+'>'+media+'</'+tag+'>';
 }
 function groupKey(name){
  if(name.startsWith('Секция / Задача'))return 'task';
  if(name.startsWith('Исследование')||name.startsWith('Метод и границы'))return 'research';
  if(name==='Решение')return 'solution';
  if(name.startsWith('Экраны и аргументы'))return 'screens';
  if(name.startsWith('Что проверить'))return 'checks';
  if(name==='Итоги')return 'results';
  return null;
 }
 return function(project,section,title){
  const data=NATIVE_CASES[project].filter(n=>groupKey(n[2])===section);
  const heading=section==='checks'?'':'<h2 class="nf-section-title">'+h(title)+'</h2>';
  return '<section class="case-width case-chapter native-chapter nf-chapter-'+section+'" id="'+h(section)+'">'+heading+data.map(n=>node(n,section)).join('')+'</section>';
 };
})();
