"use strict";
 
// Модуль 12
/*

function task5_1()
{
	let count = 0;
	return function()
	{
		console.log(count);
		count++;
	};
}
let counter5_1 = task5_1();
counter5_1();
counter5_1();


function task5_2()
{
	let count = 10;
	return function()
	{
		if (count > 0)
		{
			console.log(count);
			count--;
		}
		else
		{
			console.log('Отсчет окончен');
		}
	};
}
let counter5_2 = task5_2();
counter5_2();


// Модуль 13 


(function()
{
	return function()
	{
		return function()
		{
			console.log('!');
		};
	};
})()()();


(function(num1)
{
	return function(num2)
	{
		console.log(num1 + num2);
	};
})(1)(2);


(function(num1)
{
	return function(num2)
	{
		return function(num3)
		{
			console.log(num1 + num2 + num3);
		};
	};
})(1)(2)(3);


let counter9_1 = (function()
{
	let num = 1;
	return function()
	{
		console.log(num);
		num++;
	};
})();
counter9_1();
counter9_1();


let counter9_2 = (function()
{
	let num = 1;
	return function()
	{
		console.log(num);
		if (num >= 5)
		{
			num = 1;
		}
		else
		{
			num++;
		}
	};
})();
counter9_2();
counter9_2();
counter9_2();
counter9_2();
counter9_2();
counter9_2();



// Модуль 14 



function func2_1(arr)
{
	console.log(arr.shift());
	if (arr.length !== 0)
	{
		func2_1(arr);
	}
}
let arr2_1 = [1, 2, 3, 4, 5];
func2_1(arr2_1);


function func3_1(arr)
{
	let sum = arr.shift() ** 2;
	if (arr.length !== 0)
	{
		sum += func3_1(arr);
	}
	return sum;
}
let arr3_1 = [1, 2, 3, 4, 5];
console.log(func3_1(arr3_1));


function func4_1(obj)
{
	for (let key in obj)
	{
		if (typeof obj[key] == 'object')
		{
			func4_1(obj[key]);
		}
		else
		{
			console.log(obj[key]);
		}
	}
}
let obj4_1 = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
func4_1(obj4_1);


function func4_2(arr)
{
	let res = [];
	for (let elem of arr)
	{
		if (Array.isArray(elem))
		{
			res = res.concat(func4_2(elem));
		}
		else
		{
			res.push(elem);
		}
	}
	return res;
}
let arr4_2 = [1, [2, 7, 8], [3, 4, [5, [6, 7]]]];
console.log(func4_2(arr4_2));


function func5_1(obj)
{
	let sum = 0;
	for (let key in obj)
	{
		if (typeof obj[key] == 'object')
		{
			sum += func5_1(obj[key]);
		}
		else
		{
			sum += obj[key];
		}
	}
	return sum;
}
let obj5_1 = {a: 1, b: {c: 2, d: 3, e: 4}, f: {g: 5, j: 6, k: {l: 7, m: {n: 8, o: 9}}}};
console.log(func5_1(obj5_1));


function func5_2(arr)
{
	let str = '';
	for (let elem of arr)
	{
		if (Array.isArray(elem))
		{
			str += func5_2(elem);
		}
		else
		{
			str += elem;
		}
	}
	return str;
}
let arr5_2 = ['a', ['b', 'c', 'd'], ['e', 'f', ['g', ['j', 'k']]]];
console.log(func5_2(arr5_2));


function func6_1(arr)
{
	for (let i = 0; i < arr.length; i++)
	{
		if (Array.isArray(arr[i]))
		{
			arr[i] = func6_1(arr[i]);
		}
		else
		{
			arr[i] = arr[i] ** 2;
		}
	}
	return arr;
}

let arr6_1 = [1, [2, 7, 8], [3, 4], [5, [6, 7]]];
console.log(func6_1(arr6_1));




// Модуль 15



let arr1_1 = [4, 9, 16];
let res1_1 = arr1_1.map(function(elem) {return Math.sqrt(elem);});
console.log(res1_1);

let arr1_2 = ['a', 'b', 'c'];
let res1_2 = arr1_2.map(function(elem) {return elem + '!';});
console.log(res1_2);

let arr1_3 = ['abc', 'def'];
let res1_3 = arr1_3.map(function(elem) {return elem.split('').reverse().join('');});
console.log(res1_3);

let arr1_4 = ['123', '456', '789'];
let res1_4 = arr1_4.map(function(elem) {
	return elem.split('').map(Number);
});
console.log(res1_4);

let arr1_5 = [1, 2, 3, 4];
let res1_5 = arr1_5.map(function(elem, index) {return elem * index;});
console.log(res1_5);


let arr2_1 = [1, 2, 3, 4, 5];
let sum2_1 = 0;
arr2_1.forEach(function(elem) {
	sum2_1 += elem ** 2;
});
console.log(sum2_1);


let arr3_1 = [-2, 1, -5, 10];
let res3_1 = arr3_1.filter(function(elem)
{
	return elem > 0;
});
console.log(res3_1);

let arr3_2 = [-2, 1, -5, 10];
let res3_2 = arr3_2.filter(function(elem)
{
	return elem < 0;
});
console.log(res3_2);

let arr3_3 = [-2, 1, -5, 10, 5];
let res3_3 = arr3_3.filter(function(elem)
{
	return elem > 0 && elem < 10;
});
console.log(res3_3);

let arr3_4 = ['apple', 'cat', 'banana', 'dog'];
let res3_4 = arr3_4.filter(function(elem)
{
	return elem.length > 5;
});
console.log(res3_4);

let arr3_5 = [10, 2, 5, 15];
let res3_5 = arr3_5.filter(function(elem, index)
{
	return elem * index < 30;
});
console.log(res3_5);

let arr3_6 = [1, 2, [3, 4], 5, [6, 7]];
let res3_6 = arr3_6.filter(function(elem)
{
	return !Array.isArray(elem);
});
console.log(res3_6);


let arr4_1 = [2, 5, 8];
let res4_1 = arr4_1.every(function(elem)
{
	return elem > 0;
});
console.log(res4_1);

let arr4_2 = [10, 2, 5];
let res4_2 = arr4_2.every(function(elem, index)
{
	return elem * index < 30;
});
console.log(res4_2);


let arr5_1 = [-5, -2, 0, 3];
let res5_1 = arr5_1.some(function(elem)
{
	return elem > 0;
});
console.log(res5_1);

let arr5_2 = [1, 2, 4];
let res5_2 = arr5_2.some(function(elem, index)
{
	return elem * index > 30;
});
console.log(res5_2);


// Модуль 16


let arr1_1 = [1, 2, 3, 4, 5];
function func1_1(num1, num2, num3, num4, num5) {
	return num1 + num2 + num3 + num4 + num5;
}
let res1_1 = func1_1(...arr1_1);
console.log(res1_1);


let arr3_1 = [1, 2, 3, 4, 5];
let res3_1 = Math.min(...arr3_1);
console.log(res3_1);




// Модуль 17



function func2_1(...nums) {
	let sum = 0;
	for (let num of nums) {
		sum += num;
	}
	return sum / nums.length;
}
let res2_1 = func2_1(1, 2, 3, 4, 5);
console.log(res2_1);




// Модуль 18 


let arr1_1 = ['John', 'Smit', 'development', 'programmer', 2000];
let [name1_1, surname1_1, department1_1, position1_1, salary1_1] = arr1_1;
console.log(name1_1, surname1_1, department1_1, position1_1, salary1_1);


function func2_1() {
	return ['John', 'Smit', 'development', 'programmer', 2000];
}
let [name2_1, surname2_1, department2_1, position2_1, salary2_1] = func2_1();
console.log(name2_1, surname2_1, department2_1, position2_1, salary2_1);


let arr3_1 = ['John', 'Smit', 'development', 'programmer', 2000];
let [, , department3_1, position3_1] = arr3_1;
console.log(department3_1, position3_1);


let arr4_1 = ['John', 'Smit', 'development', 'programmer', 2000];
let [name4_1, surname4_1, ...info4_1] = arr4_1;
console.log(name4_1, surname4_1, info4_1);


let arr5_1 = ['John', 'Smit', 'development', 'programmer'];
let [name5_1, surname5_1, department5_1, position5_1 = 'trainee'] = arr5_1;
console.log(name5_1, surname5_1, department5_1, position5_1);


function func6_1() {
	return (new Date).getDate();
}
function getMonth6_1() {
	return new Date().getMonth() + 1;
}
function getYear6_1() {
	return new Date().getFullYear();
}
let arr6_1 = [];
let [year6_1 = getYear6_1(), month6_1 = getMonth6_1(), day6_1 = func6_1()] = arr6_1;
console.log(year6_1, month6_1, day6_1);


let options7_1 = {
	color: 'red',
	width: 400,
	height: 500,
};
let {color7_1, width7_1, height7_1} = options7_1;
console.log(color7_1, width7_1, height7_1);


let options8_1 = {
	color: 'red',
	width: 400,
	height: 500,
};
let {color: c8_1, width: w8_1, height: h8_1} = options8_1;
console.log(c8_1, w8_1, h8_1);


let options9_1 = {
	width: 400,
	height: 500,
};
let {color9_1 = 'black', width9_1, height9_1} = options9_1;
console.log(color9_1, width9_1, height9_1);


let options10_1 = {
	width: 400,
	height: 500,
};
let {color: c10_1 = 'black', width: w10_1, height: h10_1} = options10_1;
console.log(c10_1, w10_1, h10_1);



// №1
function func11_1([name, surname, department, position, salary]) {
	console.log(name, surname, department, position, salary);
}
func11_1(['John', 'Smit', 'development', 'programmer', 2000]);

// №2
function func11_2([name, surname, ...info]) {
	console.log(name, surname, info);
}
func11_2(['John', 'Smit', 'development', 'programmer', 2000]);

// №3
function func11_3([name, surname, department, position = 'junior']) {
	console.log(name, surname, department, position);
}
func11_3(['John', 'Smit', 'development']);

// №4
function func11_4(department, [name, surname], [year, month, day]) {
	console.log(department, name, surname, year, month, day);
}
func11_4('development', ['John', 'Smit'], [2018, 12, 31]);


// №1
function func12_1({color, width, height}) {
	console.log(color, width, height);
}
func12_1({color: 'red', width: 400, height: 500});

// №2
function func12_2({width, height, color = 'black'}) {
	console.log(width, height, color);
}
func12_2({color: 'red', width: 400, height: 500});
*/



// Модуль 19


// №1
let now1_1 = new Date();
console.log(now1_1.getDate());

// №2
let now2_1 = new Date();
console.log(now2_1.getMonth() + 1);

// №3
let now3_1 = new Date();
console.log(now3_1.getFullYear());


// №1
let str4_1 = '2025-12-31';
let res4_1 = str4_1.split('-').reverse().join('.');
console.log(res4_1);


// №1
let date5_1 = new Date();
console.log(date5_1.getDay());

// №2
let day6_1 = new Date().getDay();
if (day6_1 === 0 || day6_1 === 6) {
	console.log('выходной');
} else {
	console.log('рабочий');
}

// №3
let day7_1 = new Date().getDay();
let res7_1 = day7_1 === 0 ? 0 : 7 - day7_1;
console.log(res7_1);


// №1
let months8_1 = [
	'янв', 'фев', 'мар', 'апр', 'май', 'июн',
	'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'
];
let month8_1 = new Date().getMonth();
console.log(months8_1[month8_1]);


let date9_1 = new Date(2007, 9, 12);
let days9_1 = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
console.log(days9_1[date9_1.getDay()]);


let date10_1 = new Date(2025, 0, 1);
console.log(date10_1.getTime());


// №1
let date11_1 = new Date(1988, 2, 1);
let date11_2 = new Date(2000, 0, 10);
let diff11_1 = date11_2.getTime() - date11_1.getTime();
console.log(diff11_1 / (1000 * 60 * 60 * 24));

// №2
let date12_1 = new Date();
let date12_2 = new Date(2007, 9, 12);
let diff12_1 = date12_1.getTime() - date12_2.getTime();
console.log(diff12_1 / (1000 * 60 * 60 * 24 * 30));


// №1
let date13_1 = new Date(2000, 8, 1);
let date13_2 = new Date(2010, 1, 15);
let diff13_1 = date13_2 - date13_1;
console.log(diff13_1);

// №2
console.log(diff13_1 / (1000 * 60 * 60 * 24));

// №3
console.log(diff13_1 / (1000 * 60 * 60 * 24 * 30));

// №4
console.log(diff13_1 / (1000 * 60 * 60 * 24 * 365));


// №1
function getLastDay26_1(year, month) {
	return new Date(year, month + 1, 0).getDate();
}
console.log(getLastDay26_1(2025, 4));

// №2
let date27_1 = new Date(2025, 5, 0);
let days27_1 = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];
console.log(days27_1[date27_1.getDay()]);


// №1
function isLeap28_1(year) {
	return new Date(year, 2, 0).getDate() === 29;
}
console.log(isLeap28_1(2020));


// №1
function checkDate29_1(year, month, day) {
	let date = new Date(year, month, day);
	return date.getFullYear() === year && date.getMonth() === month && date.getDate() === day;
}
console.log(checkDate29_1(2025, 0, 31));
console.log(checkDate29_1(2025, 0, 32));


// №1
let now30_1 = new Date();
let date30_1 = new Date(now30_1.getFullYear(), 11, 31);
console.log(date30_1.getDay());

// №1
let now31_1 = new Date();
let date31_1 = new Date(now31_1.getFullYear(), now31_1.getMonth() - 1, now31_1.getDate());
console.log(date31_1.getDay());


// №1
let now32_1 = new Date();
let date32_1 = new Date(now32_1.getFullYear() + 1, 11, 31);
console.log(date32_1.getDay());

// №2
let now33_1 = new Date();
let date33_1 = new Date(now33_1.getFullYear() + 1, now33_1.getMonth(), now33_1.getDate());
console.log(date33_1.getDay());

// №3
let now34_1 = new Date();
let date34_1 = new Date(now34_1.getFullYear() - 1, now34_1.getMonth(), now34_1.getDate());
console.log(date34_1.getDay());


// №1
let now35_1 = new Date();
let date35_1 = new Date(now35_1.getFullYear(), 0, 1);
let date35_2 = new Date(now35_1.getFullYear(), 8, 10);
let diff35_1 = date35_2 - date35_1;
console.log(diff35_1 / (1000 * 60 * 60 * 24));

// №2
let now36_1 = new Date();
let date36_1 = new Date(now36_1.getFullYear(), now36_1.getMonth(), 20);
let date36_2 = new Date(now36_1.getFullYear(), now36_1.getMonth() + 1, 10);
let diff36_1 = date36_2 - date36_1;
console.log(diff36_1 / (1000 * 60 * 60 * 24));


// №1
let now37_1 = new Date();
let date37_1 = new Date(now37_1.getFullYear(), now37_1.getMonth(), now37_1.getDate() - 1, 12);
let diff37_1 = now37_1 - date37_1;
console.log(diff37_1 / (1000 * 60 * 60));


// №1
let now38_1 = new Date();
let start38_1 = new Date(now38_1.getFullYear(), now38_1.getMonth(), now38_1.getDate());
let diff38_1 = now38_1 - start38_1;
console.log(diff38_1 / (1000 * 60 * 60));


// №1
let now39_1 = new Date();
let end39_1 = new Date(now39_1.getFullYear(), now39_1.getMonth(), now39_1.getDate() + 1);
let diff39_1 = end39_1 - now39_1;
console.log(diff39_1 / (1000 * 60 * 60));


// №1
let now40_1 = new Date();
let year40_1 = now40_1.getFullYear();
let count40_1 = 0;
for (let y = 2000; y <= year40_1; y++) {
	let date40_1 = new Date(y, 0, 1);
	if (date40_1.getDay() === 0 || date40_1.getDay() === 6) {
		count40_1++;
	}
}
console.log(count40_1);


// №1
let now41_1 = new Date();
let date41_1 = new Date(now41_1.getFullYear(), now41_1.getMonth(), now41_1.getDate());
console.log((now41_1 - date41_1) / 1000);

// №2
let now42_1 = new Date();
let date42_1 = new Date(now42_1.getFullYear(), now42_1.getMonth(), now42_1.getDate() + 1);
console.log((date42_1 - now42_1) / 1000);

// №3
let now43_1 = new Date();
let date43_1 = new Date(now43_1.getFullYear() + 1, 0, 1);
console.log(Math.ceil((date43_1 - now43_1) / (1000 * 60 * 60 * 24)));

// №4
let now44_1 = new Date();
let year44_1 = now44_1.getFullYear();
let count44_1 = 0;
for (let m = 0; m < 12; m++) {
	let date44_1 = new Date(year44_1, m, 13);
	if (date44_1.getDay() === 5) {
		count44_1++;
	}
}
console.log(count44_1);

// №5
let now45_1 = new Date();
let date45_1 = new Date(now45_1.getFullYear(), now45_1.getMonth() - 3, now45_1.getDate());
console.log(date45_1.getFullYear());

// №6
let now46_1 = new Date();
let date46_1 = new Date(now46_1.getFullYear(), now46_1.getMonth() + 1, 0);
console.log(date46_1.getDay());

// №7
let now47_1 = new Date();
let year47_1 = now47_1.getFullYear();
console.log(new Date(year47_1, 2, 0).getDate() === 29);

// №8
let now48_1 = new Date();
let year48_1 = now48_1.getFullYear() - 1;
while (new Date(year48_1, 2, 0).getDate() !== 29) {
	year48_1--;
}
console.log(year48_1);

// №9
let now49_1 = new Date();
let year49_1 = now49_1.getFullYear() + 1;
while (new Date(year49_1, 2, 0).getDate() !== 29) {
	year49_1++;
}
console.log(year49_1);


// №1
let date50_1 = '2020-11-30';
let date50_2 = '2020-12-01';
if (date50_1 > date50_2) {
	console.log('date1 больше');
} else if (date50_1 < date50_2) {
	console.log('date2 больше');
} else {
	console.log('даты равны');
}


// №1
let date51_1 = '09-21';
let date51_2 = '09-23';
if (date51_1 > date51_2) {
	console.log('date1 больше');
} else if (date51_1 < date51_2) {
	console.log('date2 больше');
} else {
	console.log('даты равны');
}


// №1
let date52_1 = '08-20';
if (date52_1 >= '01-20' && date52_1 <= '02-18') { console.log('Водолей'); }
else if (date52_1 >= '02-19' && date52_1 <= '03-20') { console.log('Рыбы'); }
else if (date52_1 >= '03-21' && date52_1 <= '04-19') { console.log('Овен'); }
else if (date52_1 >= '04-20' && date52_1 <= '05-20') { console.log('Телец'); }
else if (date52_1 >= '05-21' && date52_1 <= '06-20') { console.log('Близнецы'); }
else if (date52_1 >= '06-21' && date52_1 <= '07-22') { console.log('Рак'); }
else if (date52_1 >= '07-23' && date52_1 <= '08-22') { console.log('Лев'); }
else if (date52_1 >= '08-23' && date52_1 <= '09-22') { console.log('Дева'); }
else if (date52_1 >= '09-23' && date52_1 <= '10-22') { console.log('Весы'); }
else if (date52_1 >= '10-23' && date52_1 <= '11-21') { console.log('Скорпион'); }
else if (date52_1 >= '11-22' && date52_1 <= '12-21') { console.log('Стрелец'); }
else { console.log('Козерог'); }


// №1
let now53_1 = new Date();
let noon53_1 = new Date(now53_1.getFullYear(), now53_1.getMonth(), now53_1.getDate(), 12);
if (now53_1 > noon53_1) {
	console.log('Полдень уже прошел');
} else {
	console.log('Полдень еще не наступил');
}

// №2
let now54_1 = new Date();
let midMonth54_1 = new Date(now54_1.getFullYear(), now54_1.getMonth(), 15);
if (now54_1 > midMonth54_1) {
	console.log('Половина месяца прошла');
} else {
	console.log('Половина месяца еще не прошла');
}