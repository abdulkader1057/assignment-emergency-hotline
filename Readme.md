1. Difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll.
  * getElementById("id")
    Finds one element by its id.
    document.getElementById("id");
  * getElementsByClassName("class")
    Finds all elements with that class.
    document.getElementsByClassName("class");
  * querySelector("CSS selector")
    Finds the first matching element using a CSS selector.
    document.querySelector(".card button");
  * querySelectorAll("CSS selector")
    Finds all matching elements using a CSS selector.
    document.querySelectorAll("div.card");

2. i will create and insert a new element into the DOM
  * Create an element
    let newDiv = document.createElement("div");
  * Add text
    newDiv.innerText = "i am a developer";
  * Insert into the DOM
    document.body.appendChild(newDiv); 

3. 
  * In Js, Event bubbling is the process of creating custom events
    Example:
    <div id="parent">
      <button id="child">Click me</button>
    </div>
    document.getElementById("parent").addEventListener("click", () => {
      console.log("Parent clicked!");
    });
    document.getElementById("child").addEventListener("click", () => {
      console.log("Child clicked!");
    });
  * outPut
    Child clicked!
    Parent clicked!

4. 
  * Event Delegation is an event listener Placing only once on a parent element, and using that listener to handle all events on child elements.

  * there is no need to install a separate event listener on each child .
    <ul id="list">
      <li>apple</li>
      <li>komola</li>
      <li>malta</li>
    </ul>

    document.getElementById('list').addEventListener('click', function(){
    if(even.target.tagnam === "li"){
        console.log('even.target.tagNam')
    }
  })

5. 
  * prevent default stops the browser's default behavior.
    <a href="https://google.com" id="myLink">Click Me</a>
    document.getElementById("myLink").addEventListener("click", function (event) {
      event.preventDefault();
      alert("Link clicked, but not opening!");
    });
  * Stop propagation prevents the events from bubbling to the parent element
    <div id="parent"><button id="child">Click Me</button></div>
    document.getElementById("parent").addEventListener("click", function() {
      alert("Parent clicked!");
    });

    document.getElementById("child").addEventListener("click", function(event) {
      event.stopPropagation();
      alert("Child clicked!");
    });

