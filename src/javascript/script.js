alert('wellcome');
console.log('hello');
console.log(45);
console.log('test',120,'ali');
console.error('ay vay');
console.warn('warnning');

console.group('text')
console.log('hello');
console.log(45);
console.log('test',120,'ali');
console.groupEnd();

let firstname = 'amir';
var lastname = 'refaei';
let age = 19;

console.log(age,firstname,lastname)

const arr=[1,2,3,4];
arr.push(5,6);
console.log(arr);

//string
const name = "ali";
console.log(name , typeof name);

//number
const year = 20.25;
console.log(year , typeof year);

//boolean
const t =true;
console.log(t , typeof t);

//undefined
let y;
console.log(y , typeof y);

//null
const n = null;
console.log(n , typeof n);

//array
const array=[12,'amir',true,43]
console.log(array , typeof array);

//object
const user = {
    name : 'ali' ,
    tall : 175
}
console.log(user , typeof user);

//تبدیل رشته به عدد
let value='9'
//value=parseInt(value);
//value=parseFloat(value);
//value=+value;
value = Number(value);
console.log(value , typeof value);

//تبدیل عدد به رشته
let val=30;
//val = val.toString();
//value = String(val);
console.log(val , typeof val);

//عملگر ها
let x;
x = 6+6;
x = 6-5;
x = 6*6;
x = 8%6;
x ='helo'+' '+'word';
x= 2**2;
x=5;
x = x -1;
x= 10;
x +=10;
console.log(x);
x=3;
y='5';
console.log(x === y);
console.log(x != y);
console.log(x > y);
let z;
z = 5 + '24';
console.log(z);

//array
let b;
const arrays = [1,2,3,4,5,6,7];
//arrays.push(10);
//arrays.pop();
//arrays.unshift(9);
//arrays.shift();
//arrays.reverse();
//b = arrays.includes(3);
//b = arrays.indexOf(4);
//b = arrays.slice(1,3);
b = arrays.splice(2,3);
console.log(b);

let a;
const money=[1,7,6,3];
const member=['ali', 'amir', 'hossein'];
//money.push(member);
const qury=[money , member];
console.log(qury);
console.log(qury[1][2]);
//a = money.concat(member);
//a = [...money , ...member]
let c;
const money2=[2,1,[3,4],8,[9,5]]
c = money2.flat();
console.log(c);

//نشون میده ارایه هست یا نه
v = Array.isArray(c)
console.log(v);

//q = Array.from('123456');
const o = 1 , u = 2 , w = 3;
q = Array.of(o,u,w);
console.log(q);

const person = {
    name: 'ali' ,
    age: 25
}
k = person.age;
person.name = 'amir';
delete person.age;
person.amir = 'khoshgel';
console.log(person);