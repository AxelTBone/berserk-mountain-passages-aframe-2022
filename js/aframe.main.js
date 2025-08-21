AFRAME.registerComponent("theme", {
    init:function(){
        var theme = document.getElementById("theme");
        theme.setAttribute("autoplay", "on");
        theme.setAttribute("loop", "true");
    }
});

AFRAME.registerComponent("blizzard", {
    init:function(){
        var blizzard = document.getElementById("blizzard");
        blizzard.setAttribute("autoplay", "on");
        blizzard.setAttribute("loop", "true");
    }
});

AFRAME.registerComponent("brand", {
    init:function(){
        this.el.addEventListener("click", function BackToLandingPage(){
            window.location.replace("index.html");
        });
    }
});

AFRAME.registerComponent("slayer", {
    init:function(){
        var slayerCLANG = document.getElementById("slayerCLANG");
        this.el.addEventListener("click", function SlayerFunc(){
            slayerCLANG.play();
        });
    }
});

AFRAME.registerComponent("eye", {
    init:function(){
        var eyeState = false;
        var blackSpeech = document.getElementById("blackspeech");
        this.el.addEventListener("click", function eyeFunc(){
            if(eyeState == false) {
                blackSpeech.play();
                this.setAttribute("animation", "property: rotation; to: 0 -90 0; dur: 100; loop: false;");
                this.setAttribute("animation__2", "property: position; to: 792.6 -476.397 1850.9; dur: 300; loop: false;");
                eyeState = true;
            }
            else if(eyeState == true) {
                this.setAttribute("animation", "property: rotation; to: 0 360 0; dur: 20000; easing: linear; loop: true;");
                this.setAttribute("animation__2", "property: position; to: 790.319 -476.081 1844.111; dur: 750; loop: false;");
                eyeState = false;
            }
        });
    }
});

AFRAME.registerComponent("lexicon", {
    init:function(){
        var lexiconState = false;
        this.el.addEventListener("click", function LexiconFunc(){
            if(lexiconState == false) {
                this.setAttribute("animation", "property: position; to: 788.176 -476.2 1845.400; dur: 2000; easing: linear;");
                this.setAttribute("animation__2", "property: rotation; to: 360 360 0; dur: 20000; easing: linear; loop: true;");
                lexiconState = true;
            }
            else if(lexiconState == true) {
                this.setAttribute("animation", "property: position; to: 788.176 -476.747 1845.400; dur: 2000; easing: linear;");
                this.setAttribute("animation__2", "property: rotation; to: 0 -45 -8; dur: 2000; easing: linear; loop: false;");
                lexiconState = false;
            }
        });
    }
});

AFRAME.registerComponent("puck", {
    init:function(){
        var puckState = false;
        var puckSFX = document.getElementById("puckSFX");
        this.el.addEventListener("click", function PuckFunc(){
            puckSFX.play();
            if(puckState == false) {
                this.setAttribute("animation", "property: position; to: 792.698 -476.081 1845.854; dur: 250; easing: linear;");
                puckState = true;
            }
            else if(puckState == true) {
                this.setAttribute("animation", "property: position; to: 790.319 -476.081 1844.111; dur: 250; easing: linear;");
                puckState = false;
            }
        });
    }
});

AFRAME.registerComponent("camp", {
    init:function(){
        var campState = false;
        var fireSFX = document.getElementById("fire");
        var camplight = document.getElementById("camplight");
        this.el.addEventListener("click", function CampLight() {
            fireSFX.play();
            if(campState == false) {
                camplight.setAttribute("light", "intensity: 0;");
                campState = true;
            }
            else if(campState == true) {
                camplight.setAttribute("light", "intensity: 2;");
                campState = false;
            }
        });
    }
});

AFRAME.registerComponent("play-pause", {
    init:function(){
        var berserkVideo = document.getElementById("berserkVideo");
        var videoControls = document.getElementById("videoControls");
        this.el.addEventListener("click", function videoFunc(){
            if(berserkVideo.paused){
                berserkVideo.play();
                videoControls.setAttribute("src", "#pause");
            }
            else{
                berserkVideo.pause();
                videoControls.setAttribute("src", "#play");
            }
        });
    }
});