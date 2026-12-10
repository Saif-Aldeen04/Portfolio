/* ---------- loader ---------- */
window.addEventListener('load', ()=>{
  setTimeout(()=>{ document.getElementById('loader').classList.add('hide'); }, 900);
});

/* ---------- theme toggle ---------- */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('light');
  themeToggle.textContent = document.documentElement.classList.contains('light') ? '◑' : '◐';
});

/* ---------- mobile navigation ---------- */
const nav = document.querySelector('nav');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const mobileDrawer = document.getElementById('mobileDrawer');
const mobileDrawerClose = document.getElementById('mobileDrawerClose');
const navBackdrop = document.getElementById('navBackdrop');

function closeMobileNav(){
  nav?.classList.remove('nav-open');
  mobileDrawer?.classList.remove('open');
  navBackdrop?.classList.remove('active');
  document.body.style.overflow = '';
  hamburger?.setAttribute('aria-expanded', 'false');
}

hamburger?.addEventListener('click', ()=>{
  const isOpen = nav?.classList.toggle('nav-open');
  mobileDrawer?.classList.toggle('open', Boolean(isOpen));
  navBackdrop?.classList.toggle('active', Boolean(isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
  hamburger.setAttribute('aria-expanded', String(Boolean(isOpen)));
});

mobileDrawer?.querySelectorAll('a').forEach(link=>{
  link.addEventListener('click', closeMobileNav);
});

mobileDrawerClose?.addEventListener('click', closeMobileNav);

document.addEventListener('click', (e)=>{
  if (!nav?.classList.contains('nav-open')) return;
  if (nav.contains(e.target)) return;
  closeMobileNav();
});

navBackdrop?.addEventListener('click', closeMobileNav);

/* ---------- scroll progress + back to top + nav bg ---------- */
const progress = document.getElementById('progress');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', ()=>{
  const h = document.documentElement;
  const scrolled = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
  progress.style.width = scrolled + '%';
  if(h.scrollTop > 500){ toTop.classList.add('show'); } else { toTop.classList.remove('show'); }
});
toTop.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));

/* ---------- cursor glow + magnetic buttons ---------- */
const glow = document.getElementById('cursorGlow');
document.addEventListener('mousemove', (e)=>{
  glow.style.opacity = '1';
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});
document.addEventListener('mouseleave', ()=> glow.style.opacity = '0');

document.querySelectorAll('.magnetic').forEach(btn=>{
  btn.addEventListener('mousemove', (e)=>{
    const r = btn.getBoundingClientRect();
    const x = e.clientX - r.left - r.width/2;
    const y = e.clientY - r.top - r.height/2;
    btn.style.transform = `translate(${x*0.18}px, ${y*0.3}px)`;
  });
  btn.addEventListener('mouseleave', ()=>{ btn.style.transform=''; });
});

/* ---------- floating particles ---------- */
const particlesEl = document.getElementById('particles');
for(let i=0;i<28;i++){
  const p = document.createElement('div');
  p.className='particle';
  p.style.left = Math.random()*100+'vw';
  p.style.bottom = '-10px';
  p.style.animationDuration = (10+Math.random()*14)+'s';
  p.style.animationDelay = (Math.random()*10)+'s';
  const colors=['#3B82F6','#10B981','#8B5CF6'];
  p.style.background = colors[i%3];
  particlesEl.appendChild(p);
}

/* ---------- reveal on scroll ---------- */
const revealEls = document.querySelectorAll('.reveal, .reveal-scale');
const io = new IntersectionObserver((entries)=>{
  entries.forEach((entry, i)=>{
    if(entry.isIntersecting){
      setTimeout(()=> entry.target.classList.add('in'), i*40);
      io.unobserve(entry.target);
    }
  });
}, {threshold:0.15});
revealEls.forEach(el=> io.observe(el));

/* ---------- diff bars ---------- */
const diffIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      document.querySelectorAll('.diff-fill').forEach(f=>{ f.style.width = f.dataset.w+'%'; });
      diffIO.disconnect();
    }
  });
},{threshold:0.3});
const diffSection = document.querySelector('.diff-bars');
if(diffSection) diffIO.observe(diffSection);

/* ---------- terminal typing effect ---------- */
const termBody = document.getElementById('termBody');
const termScript = [
  {type:'cmd', text:'whoami'},
  {type:'out', text:'blackess'},
  {type:'cmd', text:'skills'},
  {type:'out', text:'Python Scripting\nLinux\nNetworking\nActive Directory\nWeb Security'},
  {type:'cmd', text:'status'},
  {type:'out', text:'Securing Organizations...'},
];
async function typeLine(text, className){
  const line = document.createElement('div');
  line.className = 'term-line ' + className;
  termBody.appendChild(line);
  for(let i=0;i<text.length;i++){
    line.textContent += text[i];
    await new Promise(r=>setTimeout(r, className==='term-prompt' ? 45 : 8));
  }
  return line;
}
async function runTerminal(){
  for(const step of termScript){
    if(step.type==='cmd'){
      const line = document.createElement('div');
      line.className='term-line';
      termBody.appendChild(line);
      let prompt = '<span class="term-prompt">blackess@secbox</span><span style="color:var(--text-dim);">:~$ </span>';
      line.innerHTML = prompt;
      let content='';
      for(let i=0;i<step.text.length;i++){
        content += step.text[i];
        line.innerHTML = prompt + content + '<span class="cursor-blink"></span>';
        await new Promise(r=>setTimeout(r,55));
      }
      line.innerHTML = prompt + content;
      await new Promise(r=>setTimeout(r,250));
    } else {
      const out = document.createElement('div');
      out.className='term-line term-out';
      termBody.appendChild(out);
      out.textContent = step.text;
      await new Promise(r=>setTimeout(r,400));
    }
  }
  await new Promise(r=>setTimeout(r,1200));
  termBody.innerHTML='';
  runTerminal();
}
runTerminal();




/* ---------- counters ---------- */
const counters = document.querySelectorAll('.counter');
const counterIO = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.target,10);
      let cur=0; const step = Math.max(1, Math.floor(target/50));
      const t = setInterval(()=>{
        cur += step;
        if(cur>=target){ cur=target; clearInterval(t); }
        el.textContent = cur;
      }, 25);
      counterIO.unobserve(el);
    }
  });
},{threshold:0.4});

/* ---------- heatmaps ---------- */
function buildHeatmap(id, calendar) {
    const el = document.getElementById(id);
    if (!el) return;

    el.innerHTML = "";

    // Today in UTC
    const today = new Date();

    const todayUTC = new Date(Date.UTC(
        today.getUTCFullYear(),
        today.getUTCMonth(),
        today.getUTCDate()
    ));

    // Start ~1 year ago
    const start = new Date(todayUTC);
    start.setUTCDate(start.getUTCDate() - 370);

    // Align start to Sunday
    start.setUTCDate(
        start.getUTCDate() - start.getUTCDay()
    );

    // Find the latest date actually present in the JSON
    const timestamps = Object.keys(calendar).map(Number);
    const latestTimestamp = Math.max(...timestamps);

    const end = new Date(latestTimestamp * 1000);

    // Normalize to UTC midnight
    end.setUTCHours(0, 0, 0, 0);

    // Calculate required number of weeks
    const totalDays = Math.floor(
        (end - start) / (1000 * 60 * 60 * 24)
    ) + 1;

    const totalWeeks = Math.ceil(totalDays / 7);

    for (let week = 0; week < totalWeeks; week++) {

        for (let day = 0; day < 7; day++) {

            const d = new Date(start);
                    
            d.setUTCDate(
                start.getUTCDate() + week * 7 + day
            );
            
            // Don't create boxes after the latest date in the JSON
            if (d > end) continue;
            
            const ts = Math.floor(d.getTime() / 1000);

            const count = calendar[String(ts)] || 0;

            const cell = document.createElement("div");
            cell.className = "hm-cell";

            let color = "rgba(255,255,255,.05)";

            if (count >= 10)
                color = "#2CF5B9";
            else if (count >= 5)
                color = "#20dba3bd";
            else if (count >= 2)
                color = "#17b58bc9";
            else if (count >= 1)
                color = "#126F5B";

            cell.style.background = color;

            cell.title =
                `${d.toDateString()} - ${count} submissions`;

            el.appendChild(cell);
        }
    }
}

/* --------- GitHub ---------*/

function setRepo(repo, card) {

    document.getElementById(`repo${card}-title`).textContent =
        `📌 ${repo.name}`;

    document.getElementById(`repo${card}-description`).textContent =
        repo.description || "No description";

    document.getElementById(`repo${card}-language`).textContent =
        repo.primaryLanguage?.name || "Unknown";

    document.getElementById(`repo${card}-stars`).textContent =
        `★ ${repo.stargazerCount}`;

    document.getElementById(`repo${card}-forks`).textContent =
        `⑂ ${repo.forkCount}`;

    document.getElementById(`repo${card}-dot`).style.background =
        repo.primaryLanguage?.color || "#888";
}


fetch("data/gitResponse.json")
    .then(response => response.json())
    .then(data => {

        const repos = data.data.user.topRepositories.nodes;

        const first = repos.find(repo => repo.name === "QR-File-Transfer-System");
        const second = repos.find(repo => repo.name === "QR-File-Transfer-System");
        const third = repos.find(repo => repo.name === "Multi-Threaded_Port_Scanner");
        const fourth = repos.find(repo => repo.name === "Python-Keystroke-Logger-Educational-Project-");

        setRepo(first, 1);
        setRepo(second, 2);
        setRepo(third, 3);
        setRepo(fourth, 4);

    })
    .catch(console.error);


fetch("data/gitResponse.json")
  .then(response => response.json())
  .then(data => {

    const followerCount = data.data.user.followers.totalCount;

    const languages = data.data.user.languageBreakdown;

    const languageBar = document.getElementById("language-bar");
    const languageLegend = document.getElementById("language-legend");


    languageBar.innerHTML = "";
    languageLegend.innerHTML = "";

    languages.forEach(lang => {

        const segment = document.createElement("div");
        segment.style.width = `${lang.percentage}%`;
        segment.style.background = lang.color;

        languageBar.appendChild(segment);

        const item = document.createElement("span");
        item.innerHTML = `
            <span class="lang-dot" style="background:${lang.color};"></span>
            ${lang.name} ${lang.percentage}%
        `;

        languageLegend.appendChild(item);
    });

    const TotalFollowers = document.getElementById("followerCount");
    TotalFollowers.dataset.target = followerCount;

  });


fetch("data/gitResponse.json")
    .then(response => response.json())
    .then(data => {

        console.log(data);

        const weeks =
            data.data.user.contributionsCollection
                .contributionCalendar.weeks;

        console.log(weeks);

        buildGithubHeatmap("heatmap2", weeks);

    })
    .catch(console.error);



/* ---------- GitHub Heatmap ---------- */
function buildGithubHeatmap(id, weeks) {

    const el = document.getElementById(id);
    if (!el) return;

    el.innerHTML = "";

    weeks.forEach(week => {

        week.contributionDays.forEach(day => {

            const cell = document.createElement("div");
            cell.className = "hm-cell";

            let color = "rgba(255,255,255,.05)";

            switch(day.contributionLevel){

                case "FIRST_QUARTILE":
                    color = "#126F5B";
                    break;

                case "SECOND_QUARTILE":
                    color = "#17b58bc9";
                    break;

                case "THIRD_QUARTILE":
                    color = "#20dba3bd";
                    break;

                case "FOURTH_QUARTILE":
                    color = "#2CF5B9";
                    break;

                default:
                    color = "rgba(255,255,255,.05)";
            }

            cell.style.background = color;

            cell.title =
                `${day.date}\n${day.contributionCount} contribution${day.contributionCount !== 1 ? "s" : ""}`;

            el.appendChild(cell);

        });

    });

}


/* ---------- project modal data ---------- */
const projectDetails = {
  proj1:{
    title:'SecurityScanner',
    badge:'Automation',
    desc:'A workflow-driven security automation project designed to reduce manual effort during assessments by combining reconnaissance, scanning, and reporting into one repeatable process.',
    features:['Multiple security tools integrated into one workflow','Faster vulnerability assessment with less manual overhead','Configurable scan settings for different targets','Structured output for easier evidence collection and reporting'],
    tech:['Go','Nuclei','WP Scan'],
    link:''
  },
  proj2:{
    title:'Passwordy',
    badge:'Linux CLI',
    desc:'A Linux-first password manager built to keep credentials secure, organized, and easy to access from the terminal without adding unnecessary complexity.',
    features:['Encrypted local storage for sensitive credentials','Fast CLI workflow for day-to-day usage','Simple design for managing multiple accounts','Lightweight tool focused on security and usability'],
    tech:['Python','Cryptography'],
    link:'https://github.com/Saif-Aldeen04/Passwordy'
  },
  proj3:{
    title:'ClientSec AI',
    badge:'AI Security Analysis',
    desc:'An AI-assisted tool for analyzing client-side security in authorized websites. It combines scoped crawling, static JavaScript analysis, an interactive dashboard, and PDF reporting.',
    features:['Crawls in-scope website pages with configurable depth and page limits','Statically analyzes collected JavaScript for client-side security issues','Runs specialized AI auditors for OWASP issues, exposed secrets, and business-logic risks','Presents findings in a Streamlit dashboard and downloadable PDF report'],
    tech:['Python','Groq','Streamlit','Esprima'],
    link:'https://github.com/Saif-Aldeen04/ClientSec_AI'
  }
};
const modalOverlay = document.getElementById('modalOverlay');
const modalBox = document.getElementById('modalBox');
let modalReturnFocus = null;
function openModal(){
  modalReturnFocus = document.activeElement;
  document.body.classList.add('modal-open');
  modalOverlay.classList.add('active');
  modalBox.focus();
}
function closeModal(){
  if(!modalOverlay.classList.contains('active')) return;
  modalOverlay.classList.remove('active');
  document.body.classList.remove('modal-open');
  if(modalReturnFocus instanceof HTMLElement) modalReturnFocus.focus({preventScroll:true});
  modalReturnFocus = null;
}
const vulnerabilityFindings = [
  {name:'SQL Injection', category:'sqli', severity:'Critical', details:'A weakness in how input is handled in database operations was reported. Depending on access controls and query scope, it may affect the confidentiality or integrity of stored data.'},
  {name:'Deleted Owner Account Remains Active in Organization', category:'account-lifecycle', severity:'High', details:'The deleted account was reported to remain listed as an active organization owner, potentially leaving owner-only administrative functions without an accessible owner.'},
  {name:'Account Deletion Flow Inconsistency', category:'account-lifecycle', severity:'Low', details:'HackerOne marked this submission as a duplicate and stated that the underlying issue had already been addressed. Target identity and technical details are withheld.'},
  {name:'Full Path Disclosure', category:'information-disclosure', severity:'Medium', details:'Error responses were reported to reveal internal filesystem locations, which can expose application and deployment structure.'},
  {name:'Verbose Error Messages in Production', category:'information-disclosure', severity:'Medium', details:'Production error responses were reported to disclose exception and implementation details, making internal application behavior easier to map.'},
  {name:'API Token Exposed in URL', category:'credential-exposure', severity:'Medium', details:'Tokens included in URLs may be retained in browser history, server logs, and intermediary systems.'},
  {name:'Server Version Disclosure', category:'information-disclosure', severity:'Low', details:'HTTP responses were reported to reveal server software and version information, which can help identify the technology in use.'},
  {name:'CORS Misconfiguration', category:'security-misconfiguration', severity:'Low', details:'A permissive cross-origin policy was reported. Depending on endpoint access and browser credentials, this may allow unintended sites to read responses.'},
  {name:'DNS Zone Transfer', category:'dns-misconfiguration', severity:'Low', details:'A generic DNS configuration finding. Severity is provisional and depends on the sensitivity of the affected records; target and technical details are withheld.'},
  {name:'Manager Can Delete Owner-Created Shifts', category:'bac', severity:'Low', details:'A Manager account was reported to be able to delete shifts created by the organization owner, which may disrupt scheduling records.'},
  {name:'Self-XSS in Authenticated Chat', category:'xss', severity:'Informative', details:'The report demonstrated script execution from user-supplied chat content in the submitter’s own authenticated session. HackerOne assessed it as commonly informative because no impact on other users was demonstrated. It is listed transparently but is not counted as an eligible finding.'},
  {name:'Search Query HTML Injection', category:'html-injection', severity:'Informative', details:'User-supplied search query content was reported to be rendered as HTML in search results. The report is listed as Informative; target identity and technical details are withheld, and it is not included in the finding total.'}
];
const vulnerabilityCategories = [
  {id:'sqli', label:'SQLi · SQL Injection'},
  {id:'xss', label:'XSS · Cross-Site Scripting'},
  {id:'html-injection', label:'HTML Injection'},
  {id:'account-lifecycle', label:'Account Lifecycle'},
  {id:'information-disclosure', label:'Information Disclosure'},
  {id:'credential-exposure', label:'Credential Exposure'},
  {id:'bac', label:'BAC · Broken Access Control'},
  {id:'security-misconfiguration', label:'Security Misconfiguration'},
  {id:'dns-misconfiguration', label:'DNS Misconfiguration'}
];
document.querySelectorAll('[data-modal]').forEach(card=>{
  card.addEventListener('click', ()=>{
    const d = projectDetails[card.dataset.modal];
    modalBox.innerHTML = `
      <button class="icon-btn modal-close" id="modalClose" type="button" aria-label="Close project details">✕</button>
      <span class="pcard-badge ${d.badge==='Educational Use Only' ? 'badge-warn':'badge-live'} mono">${d.badge}</span>
      <h2 id="modalTitle" style="margin:16px 0 12px; font-size:24px;">${d.title}</h2>
      <p style="color:var(--text-dim); line-height:1.7; font-size:14.5px; margin-bottom:20px;">${d.desc}</p>
      <div class="eyebrow">FEATURES</div>
      <ul style="color:var(--text-dim); font-size:14px; line-height:2; padding-left:20px; margin-bottom:20px;">
        ${d.features.map(f=>`<li>${f}</li>`).join('')}
      </ul>
      <div class="tech-row" style="padding:0 0 22px;">${d.tech.map(t=>`<span class="tech-chip">${t}</span>`).join('')}</div>
      ${d.link ? `<a href="${d.link}" target="_blank" rel="noopener" class="btn btn-primary magnetic">View on GitHub →</a>` : `<button class="btn btn-primary magnetic" style="cursor:default;" disabled>Coming Soon...</button>`}
    `;
    openModal();
    document.getElementById('modalClose').addEventListener('click', closeModal);
  });
});
document.getElementById('vulnerabilityCount').addEventListener('click', ()=>{
  const severityCounts = ['Critical','High','Medium','Low','Informative'].map(severity=>({
    severity,
    count:vulnerabilityFindings.filter(finding=>finding.severity===severity).length
  }));
  modalBox.innerHTML = `
    <button class="icon-btn modal-close" id="modalClose" type="button" aria-label="Close vulnerability details">✕</button>
    <span class="eyebrow">EXTERNAL REPORTS</span>
    <h2 id="modalTitle" style="margin:16px 0 12px; font-size:24px;">Vulnerability Findings</h2>
    <p style="color:var(--text-dim); line-height:1.6; font-size:13px;">Twelve reports are listed, including one duplicate and two Informative submissions; these are not included in the finding total. Target identities and technical details are withheld.</p>
    <div class="finding-stats" aria-label="Severity breakdown">
      ${severityCounts.map(item=>`
        <div class="finding-stat">
          <span class="finding-severity finding-${item.severity.toLowerCase()}">${item.severity}</span>
          <strong>${item.count}</strong>
        </div>
      `).join('')}
    </div>
    <p class="finding-stats-note">Counts reflect the severity labels shown below, including the Low-labeled duplicate submission.</p>
    ${vulnerabilityCategories.map(category=>{
      const findings = vulnerabilityFindings.filter(finding=>finding.category===category.id);
      if(!findings.length) return '';
      return `
        <div class="finding-category">
          <div class="finding-category-title">
            <span>${category.label}</span>
            <span class="finding-category-count">${findings.length}</span>
          </div>
          <ul class="finding-list">
            ${findings.map(finding=>`
              <li>
                <details class="finding-detail">
                  <summary class="finding-row">
                    <span class="finding-title">${finding.name}</span>
                    <span class="finding-severity finding-${finding.severity.toLowerCase()}">${finding.severity}</span>
                  </summary>
                  <div class="finding-details">${finding.details}</div>
                </details>
              </li>
            `).join('')}
          </ul>
        </div>
      `;
    }).join('')}
    <p class="finding-note">Additional findings can be added as their details are confirmed.</p>
  `;
  openModal();
  document.getElementById('modalClose').addEventListener('click', closeModal);
});
modalOverlay.addEventListener('click', (e)=>{ if(e.target===modalOverlay) closeModal(); });

/* ---------- command palette ---------- */
const cmdkOverlay = document.getElementById('cmdkOverlay');
const cmdkInput = document.getElementById('cmdkInput');
const cmdkList = document.getElementById('cmdkList');
const commands = [
  {label:'Go to Home', action:()=>scrollToId('home')},
  {label:'Go to About', action:()=>scrollToId('about')},
  {label:'Go to Securing Organizations', action:()=>scrollToId('securing-organizations')},
  {label:'Go to Experience', action:()=>scrollToId('experience')},
  {label:'Go to Platforms', action:()=>scrollToId('platforms')},
  {label:'Go to Projects', action:()=>scrollToId('projects')},
  {label:'Go to Skills', action:()=>scrollToId('skills')},
  {label:'Go to Blog', action:()=>scrollToId('blog')},
  {label:'Go to More About Me', action:()=>scrollToId('more-about')},
  {label:'Go to Contact', action:()=>scrollToId('contact')},
  {label:'View CV', action:()=>window.open('assets/Saif Aldeen Wael CV.pdf', '_blank')},
  {label:'Toggle Theme', action:()=>themeToggle.click()},
  {label:'Open GitHub', action:()=>window.open('https://github.com/Saif-Aldeen04', '_blank')},
  {label:'Copy Email Address', action:()=>copyToClipboard('seafeldeenwael@gmail.com')},
];

function copyToClipboard(value){
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(value);
    return;
  }
  const temp = document.createElement('textarea');
  temp.value = value;
  document.body.appendChild(temp);
  temp.select();
  document.execCommand('copy');
  document.body.removeChild(temp);
}

function scrollToId(id){
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({behavior:'smooth'});
  }
  closeCmdk();
}

function renderCmdk(filter=''){
  cmdkList.innerHTML='';
  const filtered = commands.filter(c=>c.label.toLowerCase().includes(filter.toLowerCase()));
  if (!filtered.length) {
    cmdkList.innerHTML = '<div class="cmdk-item"><span>No matching command</span></div>';
    return;
  }
  filtered.forEach((c,i)=>{
    const item = document.createElement('div');
    item.className='cmdk-item'+(i===0?' active':'');
    item.innerHTML = `<span>${c.label}</span><span class="k">↵</span>`;
    item.addEventListener('click', c.action);
    cmdkList.appendChild(item);
  });
}

function openCmdk(){
  if (!cmdkOverlay || !cmdkInput || !cmdkList) return;
  cmdkOverlay.classList.add('active');
  cmdkInput.value='';
  renderCmdk();
  cmdkInput.focus();
}

function closeCmdk(){
  if (!cmdkOverlay) return;
  cmdkOverlay.classList.remove('active');
}

document.getElementById('cmdkBtn')?.addEventListener('click', openCmdk);
cmdkInput?.addEventListener('input', ()=> renderCmdk(cmdkInput.value));
cmdkOverlay?.addEventListener('click', (e)=>{ if(e.target===cmdkOverlay) closeCmdk(); });
document.addEventListener('keydown', (e)=>{
  if((e.metaKey||e.ctrlKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); cmdkOverlay && cmdkOverlay.classList.contains('active') ? closeCmdk() : openCmdk(); }
  if(e.key==='Escape'){ closeCmdk(); closeMobileNav(); closeModal(); }
});

/* ---------- resume button fallback ---------- */
const resumeBtn = document.getElementById('resumeBtn');
if (resumeBtn) {
  resumeBtn.addEventListener('click', (e)=>{
    e.preventDefault();
    alert('Add your resume PDF link here to enable this download.');
  });
}


