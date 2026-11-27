(function(){
  // mobile menu
  var burger=document.querySelector(".burger"),nav=document.querySelector("nav.main");
  if(burger)burger.onclick=function(){var o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)};

  // register page: the program comes from the button the parent pressed (?program=slug)
  var sel=document.getElementById("program");
  if(sel){
    var bib=document.getElementById("side-bib"),num=document.getElementById("side-num"),svg=bib.closest("svg"),
        nm=document.getElementById("side-name"),when=document.getElementById("side-when"),fee=document.getElementById("side-fee");
    function show(){
      var o=sel.options[sel.selectedIndex];
      if(!sel.value){bib.setAttribute("fill","#d9ded8");num.textContent="?";num.setAttribute("fill","#fff");
        nm.textContent="Choose a program";when.textContent="Pick one from the list and its details show here.";fee.textContent="";return}
      bib.setAttribute("fill",o.dataset.c);num.textContent=o.dataset.num;num.setAttribute("fill",o.dataset.ink);
      nm.textContent=o.textContent.replace(/ \(.*\)$/,"");when.textContent=o.dataset.when;fee.textContent=o.dataset.fee;
      svg.classList.remove("pop");void svg.offsetWidth;svg.classList.add("pop");
      setTimeout(function(){svg.classList.remove("pop")},400);
    }
    var slug=(new URLSearchParams(location.search).get("program")||"").replace(/[^a-z-]/g,"");
    if(slug&&sel.querySelector('option[value="'+slug+'"]'))sel.value=slug;
    show();sel.addEventListener("change",show);
  }

  // demo forms: nothing is sent anywhere
  document.querySelectorAll("form[data-demo]").forEach(function(f){
    f.addEventListener("submit",function(e){
      e.preventDefault();
      if(f.id==="reg"){
        var o=sel.options[sel.selectedIndex].textContent.replace(/ \(.*\)$/,"");
        document.getElementById("done-text").textContent=f.first.value.trim()+" is registered for "+o+". We will email "+f.pemail.value.trim()+" a confirmation and payment details.";
      }
      f.classList.add("sent");
      var d=f.querySelector(".done");if(d)d.focus();
      window.scrollTo({top:f.getBoundingClientRect().top+scrollY-120,behavior:"smooth"});
    });
  });
})();
