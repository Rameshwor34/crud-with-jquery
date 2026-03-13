// ------------------------------
// Local Storage Functions
// ------------------------------
function getLocalStorage() {
    const list = localStorage.getItem("grocery-list");
    return list ? JSON.parse(list) : [];
  }
  
  function setLocalStorage(itemsArray) {
    localStorage.setItem("grocery-list", JSON.stringify(itemsArray));
  }
  
  // ------------------------------
  // App State
  // ------------------------------
  let items = getLocalStorage();
  let editId = null;
  
  // ------------------------------
  // Generate Unique ID
  // ------------------------------
  function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
  
  // ------------------------------
  // Render App
  // ------------------------------
  function render() {
    const $app = $("#app");
    $app.empty();
  
    const $itemsContainer = $('<div class="items"></div>');
  
    items.forEach((item) => {
      const $singleItem = $('<div class="single-item"></div>');
  
      const $checkbox = $('<input type="checkbox" class="completed-checkbox" />').prop("checked", item.completed);
      const $p = $('<p></p>').text(item.name).css("text-decoration", item.completed ? "line-through" : "none");
  
      // Toggle completed when clicking checkbox or text
      $checkbox.change(() => editCompleted(item.id));
      $p.click(() => editCompleted(item.id));
  
      // Edit button
      const $editBtn = $('<button class="btn icon-btn edit-btn" type="button"></button>')
        .html('<i class="fa-regular fa-pen-to-square"></i>')
        .click(() => setEditId(item.id));
  
      // Delete button
      const $deleteBtn = $('<button class="btn icon-btn remove-btn" type="button"></button>')
        .html('<i class="fa-regular fa-trash-can"></i>')
        .click(() => removeItem(item.id));
  
      $singleItem.append($checkbox, $p, $editBtn, $deleteBtn);
      $itemsContainer.append($singleItem);
    });
  
    // Form
    const $form = $('<form class="form"></form>');
    const $input = $('<input type="text" class="form-input" placeholder="Add item..." required />');
    const $submitBtn = $('<button type="submit" class="btn submit-btn"></button>').text(editId ? "Update" : "Add");
  
    if (editId) {
      const itemToEdit = items.find((item) => item.id === editId);
      if (itemToEdit) $input.val(itemToEdit.name);
    }
  
    $form.append($input, $submitBtn);
  
    $form.submit((e) => {
      e.preventDefault();
      const name = $input.val().trim();
      if (!name) return;
  
      if (editId) {
        updateItemName(name);
      } else {
        addItem(name);
      }
    });
  
    $app.append($form);
    $app.append($itemsContainer);
  
    // Focus input after render if editing
    if (editId) {
      setTimeout(() => $(".form-input").focus(), 0);
    }
  }
  
  // ------------------------------
  // CRUD Functions
  // ------------------------------
  function addItem(name) {
    const newItem = { id: generateId(), name, completed: false };
    items.push(newItem);
    setLocalStorage(items);
    render();
  }
  
  function updateItemName(newName) {
    items = items.map((item) => (item.id === editId ? { ...item, name: newName } : item));
    editId = null;
    setLocalStorage(items);
    render();
  }
  
  function setEditId(itemId) {
    editId = itemId;
    render();
  }
  
  function editCompleted(itemId) {
    items = items.map((item) => (item.id === itemId ? { ...item, completed: !item.completed } : item));
    setLocalStorage(items);
    render();
  }
  
  function removeItem(itemId) {
    items = items.filter((item) => item.id !== itemId);
    setLocalStorage(items);
    render();
  }
  
  // ------------------------------
  // Initialize App
  // ------------------------------
  $(document).ready(() => {
    render();
  });