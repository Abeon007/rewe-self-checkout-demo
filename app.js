let total=0;
const cartItems=document.getElementById('cartItems');
const totalEl=document.getElementById('total');

function openBag(){document.getElementById('bagModal').style.display='block'}
function openSearch(){document.getElementById('searchModal').style.display='block'}
function closeModal(id){document.getElementById(id).style.display='none'}

function addBag(){addItem('REWE Bag',0.25);closeModal('bagModal')}
function scanItem(){addItem('Scanned Item',1.00)}

function addItem(name,price){
 const li=document.createElement('li');
 li.textContent=`${name} €${price.toFixed(2)}`;
 cartItems.appendChild(li);
 total+=price;
 totalEl.textContent=`Total: €${total.toFixed(2)}`;
 closeModal('searchModal');
}

function goToCoupons(){document.getElementById('couponModal').style.display='block'}
function goToPayment(){closeModal('couponModal');document.getElementById('paymentModal').style.display='block'}
function confirmPayment(){closeModal('paymentModal');document.getElementById('confirmModal').style.display='block'}
function reset(){location.reload()}
