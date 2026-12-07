(() => {
  "use strict";
  const timeNode=document.getElementById("localTime");
  const dateNode=document.getElementById("localDate");
  const kickerNode=document.getElementById("messageKicker");
  const titleNode=document.getElementById("messageTitle");
  const copyNode=document.getElementById("messageCopy");
  const noteNode=document.getElementById("messageNote");
  const button=document.getElementById("noteButton");

  const dayparts=[
    {name:"MORNING",from:5,to:11,title:"Good morning.",copy:"Daily status: online. A new day is underway. Please proceed at a pace that feels manageable."},
    {name:"AFTERNOON",from:12,to:16,title:"Good afternoon.",copy:"Routine check-in available. Have you taken a break and had something to eat?"},
    {name:"EVENING",from:17,to:21,title:"Good evening.",copy:"Daily status: winding down. You may begin lowering today's workload."},
    {name:"LATE NIGHT",from:22,to:4,title:"Still awake?",copy:"Late-hour activity detected. Rest is recommended when convenient."}
  ];

  // N.A.N.A. system messages are original interface copy, presented as the assistant's voice.
  const nanaMessages=[
    ["SYSTEM REMINDER","Hydration check: please remember to drink water when appropriate."],
    ["WELLNESS CHECK","Current recommendation: take a short pause. Continuous activity is not required."],
    ["DAILY NOTICE","A reminder from N.A.N.A.: meals and rest are also part of a productive day."],
    ["STATUS UPDATE","No immediate task detected. You may use this interval to relax."],
    ["ROUTINE CHECK","Have you been looking after yourself? Please do not postpone every need until later."],
    ["REST PROTOCOL","If your tasks are complete, consider allowing yourself some uninterrupted rest."]
  ];

  // Only verbatim, attributed in-game lines are presented as Dr. Luuk's dialogue.
  const luukMessages=[
    {text:"Take it easy. Do you want one too?",source:"Idle: III",url:"https://wutheringwaves.fandom.com/wiki/Luuk_Herssen/Voicelines"},
    {text:"May things go well for you.",source:"What Burns Beneath Frostlands",url:"https://wuthering.th.gl/db/stories/story_100033"},
    {text:"I'm always here.",source:"What Burns Beneath Frostlands",url:"https://wuthering.th.gl/db/stories/story_100033"},
    {text:"Just get some rest.",source:"Gold Suspended in Shadows",url:"https://wuthering.th.gl/db/stories/story_100037"},
    {text:"Don't push yourself too hard.",source:"All That Sunlight Touches",url:"https://wuthering.th.gl/db/stories/story_100036"},
    {text:"Go a little easier on yourself.",source:"All That Sunlight Touches",url:"https://wuthering.th.gl/db/stories/story_100036"},
    {text:"Come in. Let's talk over some hot drinks.",source:"Starlights from Yesterdays",url:"https://wuthering.th.gl/db/stories/story_100040"}
  ];
  let currentPart="EVENING";
  let lastMessageKey="";
  function getDaypart(hour){return dayparts.find(p=>p.from<=p.to?hour>=p.from&&hour<=p.to:hour>=p.from||hour<=p.to);}
  function setMessage(kicker,title,copy,source=null){
    kickerNode.textContent=kicker;
    titleNode.textContent=title;
    copyNode.textContent=copy;
    noteNode.hidden=!source;
    if(source){noteNode.textContent="SOURCE · "+source.source;noteNode.href=source.url;}
  }
  function updateClock(){
    const now=new Date();
    timeNode.textContent=new Intl.DateTimeFormat(undefined,{hour:"numeric",minute:"2-digit"}).format(now);
    dateNode.textContent=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric"}).format(now);
    const part=getDaypart(now.getHours());
    if(part.name!==currentPart||!titleNode.dataset.initialized){
      currentPart=part.name;
      setMessage("N.A.N.A. // "+part.name+" STATUS",part.title,part.copy);
      titleNode.dataset.initialized="true";
      lastMessageKey="";
    }
    window.setTimeout(updateClock,60000-(now.getTime()%60000)+30);
  }
  function requestCheckIn(){
    const useLuuk=Math.random()<.42;
    if(useLuuk){
      const pool=luukMessages;
      let item;
      do{item=pool[Math.floor(Math.random()*pool.length)];}while(pool.length>1&&item.text===lastMessageKey);
      lastMessageKey=item.text;
      setMessage("DR. LUUK // IN-GAME DIALOGUE","A word from Dr. Luuk.",item.text,item);
    }else{
      let item;
      do{item=nanaMessages[Math.floor(Math.random()*nanaMessages.length)];}while(nanaMessages.length>1&&item[1]===lastMessageKey);
      lastMessageKey=item[1];
      setMessage("N.A.N.A. // SYSTEM MESSAGE","A note from N.A.N.A.",item[1]);
    }
  }
  button.addEventListener("click",requestCheckIn);
  updateClock();
})();
