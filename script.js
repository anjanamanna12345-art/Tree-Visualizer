/**
 * 
 */
console.log("Hello Tree Visualizer");
console.log("My first JavaScript program");

let root= null;
 
class Node{
	constructor(value){
		this.value=value;
		this.left=null;
		this.right=null;
	}
}

function insertNode(){
	
	let value = Number(document.getElementById("nodeValue").value);
	
	if(document.getElementById("nodeValue").value === ""){
		alert("Please enter a Number");
		return;
	}
	
	if(root==null){
		root = new Node(value);
		
	}else{
		insert(root, value);
		
	}
	
	displayTree();
	document.getElementById("nodeValue").value="";
	
}

//insert helper method
function insert(current, value){
	
	if(value< current.value){
		
		if(current.left === null){
			current.left=new Node(value);
	}else{
		insert (current.left, value);
	} 
	}
	else if(value> current.value){
		 
		if(current.right == null){
			current.right = new Node(value);
		}else{
		insert(current.right, value);
			
		}
		}else{
		alert("Duplicate values are not allowed");	
		}
	}
//search a value

function searchNode(){

    if(document.getElementById("nodeValue").value === ""){
        alert("Please enter a number");
        return;
    }

    let value = Number(document.getElementById("nodeValue").value);

    let result = search(root, value);

    if(result){
        alert(value + " found in the tree!");
    }else{
        alert(value + " not found!");
    }
}

//search helper method

function search(current, value){
	if(current=== null){
		return false;
	}
	if(current.value === value){
		return true;
	}
	
	if(value< current.value){
		return search(current.left, value);
		
	}
	return search(current.right, value);
}

//Delete a value

function deleteNode(){
	
	let value = Number(document.getElementById("nodeValue").value);
	
	
	
	if(document.getElementById("nodeValue").value === ""){
		alert("please enter a number");
		return;
	}
	
	root = deleteValue(root, value);
	
	displayTree();
	document.getElementById("nodeValue").value="";
	
}

//delete helper method

function deleteValue(current, value){
	
	if(current === null){
		return null;
	}
	
	if(value< current.value){
		current.left = deleteValue(current.left, value);
		
	}
	else if(value > current.value){
			current.right = deleteValue(current.right, value);
	}
	else{
		 if(current.left === null){
			return current.right;
		 }
		 
		 if(current.right === null){
		 			return current.left;
		 		 }
		let successor = current.right;
		
		while(successor.left != null){
			successor=successor.left;
		}
		
		current.value=successor.value;
		current.right= deleteValue(current.right,successor.value);
	}	
	
	return current;	
}

//Display the tree

function displayTree(){

    let treeArea = document.getElementById("tree");

    treeArea.innerHTML = "";

    if(root === null){
        treeArea.innerHTML = "Tree is empty";
        return;
    }

    let container = document.createElement("div");
    container.className = "tree-container";

    function show(current){

        if(current === null){
            return null;
        }

        let node = document.createElement("div");
        node.className = "tree-node";

        let circle = document.createElement("div");
        circle.className = "node-circle";
        circle.textContent = current.value;

        node.appendChild(circle);

        if(current.left !== null || current.right !== null){

            let children = document.createElement("div");
            children.className = "tree-children";
			
			if(current.left !== null && current.right !== null){
			    children.classList.add("has-both");
			}
			else if(current.left !== null){
			    children.classList.add("only-left");
			}
			else{
			    children.classList.add("only-right");
			}

            // Left child position
			let leftSlot = document.createElement("div");
			leftSlot.className = "tree-slot";

			if(current.left !== null){
			    leftSlot.appendChild(show(current.left));
			}else{
			    leftSlot.classList.add("empty");
			}

            // Right child position
			let rightSlot = document.createElement("div");
			rightSlot.className = "tree-slot";

			if(current.right !== null){
			    rightSlot.appendChild(show(current.right));
			}else{
			    rightSlot.classList.add("empty");
			}

            children.appendChild(leftSlot);
            children.appendChild(rightSlot);

            node.appendChild(children);
        }

        return node;
    }

    container.appendChild(show(root));
    treeArea.appendChild(container);
}

// Inorder Traversal

function inorderTraversal() {

    let result = [];

    function traverse(current) {

        if (current === null) {
            return;
        }

        traverse(current.left);

        result.push(current.value);

        traverse(current.right);
    }

    traverse(root);

    return result;
}

// Create Inorder Traversal button

function addInorderButton() {

    let treeArea = document.getElementById("tree");

    let button = document.createElement("button");

    button.textContent = "Inorder Traversal";

    let resultArea = document.createElement("p");

    resultArea.id = "traversalResult";

    button.addEventListener("click", function() {

        let result = inorderTraversal();

        resultArea.textContent = "Inorder: " + result.join(" → ");

    });

    let controls = document.createElement("div");

    controls.appendChild(button);

    controls.appendChild(resultArea);

    treeArea.parentNode.insertBefore(controls, treeArea);
}

// Run after the page loads

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", addInorderButton);

} else {

    addInorderButton();

}

// Preorder Traversal

function preorderTraversal() {

    let result = [];

    function traverse(current) {

        if (current === null) {
            return;
        }

        result.push(current.value);

        traverse(current.left);

        traverse(current.right);
    }

    traverse(root);

    return result;
}

// Create Preorder Traversal button

function addPreorderButton() {

    let treeArea = document.getElementById("tree");

    let button = document.createElement("button");

    button.textContent = "Preorder Traversal";

    let resultArea = document.createElement("p");

    resultArea.id = "preorderResult";

    button.addEventListener("click", function() {

        let result = preorderTraversal();

        resultArea.textContent = "Preorder: " + result.join(" → ");

    });

    let controls = document.createElement("div");

    controls.appendChild(button);

    controls.appendChild(resultArea);

    treeArea.parentNode.insertBefore(controls, treeArea);
}

// Run after the page loads

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", addPreorderButton);

} else {

    addPreorderButton();

}

// Postorder Traversal

function postorderTraversal() {

    let result = [];

    function traverse(current) {

        if (current === null) {
            return;
        }

        traverse(current.left);

        traverse(current.right);

        result.push(current.value);
    }

    traverse(root);

    return result;
}

// Create Postorder Traversal button

function addPostorderButton() {

    let treeArea = document.getElementById("tree");

    let button = document.createElement("button");

    button.textContent = "Postorder Traversal";

    let resultArea = document.createElement("p");

    resultArea.id = "postorderResult";

    button.addEventListener("click", function() {

        let result = postorderTraversal();

        resultArea.textContent = "Postorder: " + result.join(" → ");

    });

    let controls = document.createElement("div");

    controls.appendChild(button);

    controls.appendChild(resultArea);

    treeArea.parentNode.insertBefore(controls, treeArea);
}

// Run after the page loads

if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", addPostorderButton);

} else {

    addPostorderButton();

}


// Reset Tree
function resetTree() {

    root = null;

    displayTree();

    document.getElementById("nodeValue").value = "";

    document.getElementById("inorderResult").textContent = "";

    document.getElementById("preorderResult").textContent = "";

    document.getElementById("postorderResult").textContent = "";

}

// Create Reset Tree button
function addResetButton() {

    let treeArea = document.getElementById("tree");

    let button = document.createElement("button");

    button.textContent = "Reset Tree";

    button.addEventListener("click", function() {
        resetTree();
    });

    let controls = document.createElement("div");

    controls.appendChild(button);

    treeArea.parentNode.insertBefore(controls, treeArea);
}

// Run after page loads
if (document.readyState === "loading") {

    document.addEventListener("DOMContentLoaded", addResetButton);

} else {

    addResetButton();

}
