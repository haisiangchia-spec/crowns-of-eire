const {chromium}=require("playwright"),assert=require("node:assert/strict"),path=require("node:path");

(async()=>{
  const browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:["--no-sandbox"]});
  try{
    for(const width of [320,360,390,430,600,768,1024]){
      const page=await browser.newPage({viewport:{width,height:844},isMobile:width<=600,hasTouch:width<=600});
      const errors=[];
      page.on("pageerror",e=>errors.push(e.message));
      await page.goto("file://"+path.resolve(__dirname,"index.html"));
      await page.getByRole("button",{name:"Chronicle",exact:true}).click();
      async function check(label){
        const layout=await page.evaluate(()=>{
          const el=document.documentElement;
          const tabs=[...document.querySelectorAll(".chronicle-tabs button")];
          const parent=document.querySelector(".chronicle-tabs").getBoundingClientRect();
          const icons=[...document.querySelectorAll(".chronicle-tools .calendar-icon-button")].map(button=>{
            const b=button.getBoundingClientRect(),s=button.querySelector("svg").getBoundingClientRect();
            return {x:Math.abs((b.left+b.right-s.left-s.right)/2),y:Math.abs((b.top+b.bottom-s.top-s.bottom)/2)};
          });
          return {icons,viewport:el.clientWidth,scroll:el.scrollWidth,rows:new Set(tabs.map(t=>Math.round(t.getBoundingClientRect().top))).size,tabs:tabs.length,within:tabs.every(t=>{const b=t.getBoundingClientRect();return b.left>=parent.left-1&&b.right<=parent.right+1}),errors:[...document.querySelectorAll(".calendar-cell")].filter(t=>t.scrollWidth>t.clientWidth+1).length};
        });
        assert.equal(layout.tabs,6,label);
        assert.equal(layout.icons.length,label.startsWith("GM")?3:2,label+" icon count");
        for(const icon of layout.icons)assert(icon.x<=1&&icon.y<=1,JSON.stringify({width,label,icon}));
        assert(layout.scroll<=layout.viewport+1,JSON.stringify({width,label,...layout}));
        assert(layout.within,label+" tabs overflow their container");
        assert.equal(layout.rows,width<=600?2:1,label+" tab rows");
        assert.equal(layout.errors,0,label+" calendar cell overflow");
        if(label.startsWith("GM book")){
          const scene=page.locator(".chapter-page details[data-chronicle-scene]").first(),opening=scene.locator(".chronicle-opening").first(),beat=scene.locator("details[data-chronicle-beat]").first();
          assert(await scene.count()>0,label+" parent scene");assert(await opening.count()>0,label+" scene opening");assert(await beat.count()>0,label+" nested beat");
          await scene.evaluate(d=>d.open=false);
          assert(!(await opening.isVisible()),label+" closed scene hides opening");assert(!(await beat.isVisible()),label+" closed scene hides beats");
          await scene.evaluate(d=>d.open=true);await beat.evaluate(d=>d.open=false);
          assert(await opening.isVisible(),label+" opened scene shows opening");assert(await beat.isVisible(),label+" opened scene shows beat");
          assert(!(await beat.locator(".chapter-accordion-body").first().isVisible()),label+" beat remains collapsible");
          await beat.evaluate(d=>d.open=true);assert(await beat.locator(".chapter-accordion-body").first().isVisible(),label+" beat can be expanded");
        }
        const before=await page.evaluate(()=>{
          const sections=[...document.querySelectorAll("main details")].filter(d=>!d.closest("dialog"));
          sections.forEach(d=>d.open=true);
          return {sections:sections.length,dialogs:[...document.querySelectorAll("main dialog details")].map(d=>d.open),storage:JSON.stringify(localStorage)};
        });
        await page.getByRole("button",{name:"Collapse all accordions",exact:true}).click();
        const after=await page.evaluate(()=>({sections:[...document.querySelectorAll("main details[open]")].filter(d=>!d.closest("dialog")).length,dialogs:[...document.querySelectorAll("main dialog details")].map(d=>d.open),storage:JSON.stringify(localStorage)}));
        assert.equal(after.sections,0,label+" collapse all");
        assert.deepEqual(after.dialogs,before.dialogs,label+" leaves dialogs untouched");
        assert.equal(after.storage,before.storage,label+" does not alter campaign save");
        if(before.sections){await page.evaluate(()=>{let d=[...document.querySelectorAll("main details")].find(d=>!d.closest("dialog"));if(d)d.open=true});assert(await page.evaluate(()=>[...document.querySelectorAll("main details[open]")].some(d=>!d.closest("dialog"))),label+" still allows reopening");}

      }
      await check("GM calendar");
      for(let n=1;n<=5;n++){await page.getByRole("button",{name:"Book "+n,exact:true}).click();await check("GM book "+n);assert.equal(await page.locator(".chapter-page").count(),1)}
      await page.getByRole("button",{name:"Calendar",exact:true}).click();
      await page.getByRole("switch",{name:"Player preview"}).check();
      await check("Player calendar");
      await page.getByRole("button",{name:"Book 1",exact:true}).click();
      await check("Player book 1");
      for(const tab of ["Overview","Rules","Atlas","Domain desk","Characters"]){await page.getByRole("button",{name:tab,exact:true}).first().click();assert.equal(await page.getByRole("button",{name:"Collapse all accordions",exact:true}).count(),0,tab+" unaffected");}
      assert.deepEqual(errors,[]);
      await page.close();
    }
    console.log("PASS mobile and desktop Chronicle layouts");
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
