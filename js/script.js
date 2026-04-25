// Loader Scripts

var loader = document.getElementById('preloader')

window.addEventListener('load', function() {
   setTimeout(function() {
      loader.style.display = "none";
      document.body.style.overflowY = "auto";
   },0)
})

// Main Scripts

let MenuBarStyle = false;

function scrollToAbout() {
   window.scrollTo(0,0);
   window.scrollTo({ left: 0, top: document.body.scrollHeight, behavior: 'smooth' });
}

document.getElementById('mMenu').addEventListener('click',function() {
   if(MenuBarStyle == false) {
      MenuBarStyle = true;
      document.getElementById('bar2').style.width = "30px";
      document.getElementById('bar3').style.width = "20px";
      document.getElementById('bar2').style.marginLeft = "5px";
      document.getElementById('bar3').style.marginLeft = "15px";
      document.getElementById('mMenuBox').style.display = "block";
   }
   else {
      MenuBarStyle = false;
      document.getElementById('bar2').style.width = "35px";
      document.getElementById('bar3').style.width = "35px";
      document.getElementById('bar2').style.marginLeft = "0px";
      document.getElementById('bar3').style.marginLeft = "0px";
      document.getElementById('mMenuBox').style.display = "none";
   }
})

myLoop();

function myLoop() {
   setTimeout(function(){
      if(window.innerWidth > 750) {
         MenuBarStyle = false;
         document.getElementById('bar2').style.width = "35px";
         document.getElementById('bar3').style.width = "35px";
         document.getElementById('bar2').style.marginLeft = "0px";
         document.getElementById('bar3').style.marginLeft = "0px";
         document.getElementById('mMenuBox').style.display = "none";
      }
      myLoop();
   },100)
}

function map() {
   window.location.replace('https://www.google.com/maps?ll=16.787129,96.217096&z=11&t=m&hl=en&gl=MM&mapclient=embed&cid=14573393863768479427');
}

function socialMediaLink(media) {
   if (media == "facebook") {
      if(window.innerWidth < 1000) {
         window.location.href = "fb://facewebmodal/f?href=https://www.facebook.com/Tasty-Myanmar-Canteen-Service-113373331674054/";
      }
      else {
         window.location.replace('https://www.facebook.com/Tasty-Myanmar-Canteen-Service-113373331674054/');
      }
   }
}

function error(option) {
   if(option == "contactUs") {
      alert('"Contact Us" ' + "isn't available in this site!");
   }
}

function togglePopUpFB() {
   document.getElementById('popUpBoxFB').style.display = "block";
   document.getElementById('popUpBoxCover').style.display = "block";
}

document.getElementById('popUpBoxCover').addEventListener('click', function() {
   document.getElementById('popUpBoxFB').style.display = "none";
   document.getElementById('popUpBoxCover').style.display = "none";
})

function uniRedirect(option) {
   if(option == 'web') {
      window.location.replace('https://www.facebook.com/Tasty-Myanmar-Canteen-Service-113373331674054/');
   }
   else if(option == 'app') {
      window.location.href = "fb://facewebmodal/f?href=https://www.facebook.com/Tasty-Myanmar-Canteen-Service-113373331674054/";
   }
}