(function(){
  // mobile menu
  var burger=document.querySelector(".burger"),nav=document.querySelector("nav.main");
  if(burger)burger.onclick=function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)};

  // register page: program comes from the button the parent clicked (?program=slug)
  var sel=document.getElementById("program");
  if(sel){
    var slug=new URLSearchParams(location.search).get("program");
    var box=document.getElementById("chosen"),name=document.getElementById("chosen-name");
    function show(){
      var o=sel.options[sel.selectedIndex];
      if(sel.value){name.textContent=o.textContent;box.hidden=false}else box.hidden=true;
    }
    if(slug&&sel.querySelector('option[value="'+slug.replace(/[^a-z-]/g,"")+'"]'))sel.value=slug;
    show();sel.onchange=show;
  }

  // demo forms: nothing is sent anywhere
  document.querySelectorAll("form[data-demo]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      if(f.id==="reg"){
        var first=f.first.value.trim(),o=sel.options[sel.selectedIndex].textContent;
        document.getElementById("done-text").textContent=first+" is registered for "+o+". We will email "+f.pemail.value.trim()+" a confirmation and payment details.";
      }
      f.classList.add("sent");
      var d=f.querySelector(".done");if(d)d.focus();
    });
  });

  // gentle reveal
  var els=document.querySelectorAll(".card,.prog,.coach,.three>div,.ticks li");
  els.forEach(function(el){el.classList.add("reveal")});
  if("IntersectionObserver" in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}})},{threshold:.1});
    els.forEach(function(el){io.observe(el)});
  }else els.forEach(function(el){el.classList.add("in")});
})();
