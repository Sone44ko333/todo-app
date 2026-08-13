


const inputField = document.querySelector ('.inputField');

const btn = document.querySelector ('.btn');

const toDoContainer = document.querySelector ('.toDoContainer');

inputField.addEventListener ('keypress', (event) => {
   if (event.key === 'Enter') {
      btn.click ();
   }
}); 

btn.addEventListener ('click', () => {

   if (inputField.value.trim() === '') return;

   const item = document.createElement ('li');
   
   item.innerText = inputField.value; 

   item.classList.add ('toDoAdded');
  
   toDoContainer.appendChild (item); 
 
   inputField.value = '';

   item.addEventListener ('click', ()=> {

      item.classList.add ('toDoCompleted');
   })

   item.addEventListener ('dblclick', ()=> {

      toDoContainer.removeChild(item);

   })


})
 gsap.from(".header", {
    y: -30,
    opacity: 0,
    duration: 1
});