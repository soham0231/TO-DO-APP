let input=document.querySelector('input');
let btn=document.querySelector('button');
let ul=document.querySelector('ul');

btn.addEventListener('click',function(){
  let list=document.createElement('li');
  ul.append(list);
  list.innerText=input.value;
  input.value='';

  let delbtn=document.createElement('button');
  delbtn.innerText='delete';
  list.appendChild(delbtn);

});

ul.addEventListener('click',function(event){
    if(event.target.nodeName=='BUTTON'){
        let parent=event.target.parentElement;
        parent.remove();
    }
});

