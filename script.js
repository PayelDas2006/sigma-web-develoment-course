function searchFood{
    let input=document.getElementById("Search").ariaValueMax.toLowerCase();
    let items=document.getElementsByClassName("item");
    for(let i=0;i<items.length;i++)
    {

        let text=items[i].innerText.toLowercase();
        if(text.includes(input)){items[i].Style.display="block";
        }
        else{
            items[i].style.display="none";
        }
        
    }
}   
    function openTab(evt, tabName) {
        var tabcontent = document.getElementsByClassName("tab-content");
        for (var i = 0; i < tabcontent.length; i++) {
            tabcontent[i].style.display = "none";
        }

        var tablinks = document.getElementsByClassName("tab-btn");
        for (var i = 0; i < tablinks.length; i++) {
            tablinks[i].className = tablinks[i].className.replace(" active");
        }
        
        document.getElementById(tabName).style.display = "block";
        evt.currentTarget.className += " active";
    }
    