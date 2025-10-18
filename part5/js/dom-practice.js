/* eslint-env browser */

document.addEventListener('DOMContentLoaded', function () {
  // STEP 2: 
  const btn2 = document.getElementById('btn2');
  btn2.onclick = function () {
    alert('I have been clicked (DOM property)');
  };

  // STEP 3: 
  const btn3 = document.getElementById('btn3');
  function handleClick3() {
    alert('I have been clicked (addEventListener + named fn)');
  }
  btn3.addEventListener('click', handleClick3);

  // STEP 4: 
  const btn4 = document.getElementById('btn4');
  btn4.addEventListener('click', function () {
    alert('I have been clicked (inline callback)');
  });
});
