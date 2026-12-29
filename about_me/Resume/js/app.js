
    let scrollTop = 0;
    let bar;

    window.onload = function(){
      bar = document.getElementsByClassName("bar")[0];
    }

    window.addEventListener("scroll", function(e){
      scrollTop = document.documentElement.scrollTop;
      let per = Math.ceil(scrollTop / (document.body.offsetHeight - window.innerHeight) * 100);

      bar.style.width = per +"%";
    }, false)

  