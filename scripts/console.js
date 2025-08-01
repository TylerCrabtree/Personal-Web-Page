var messages = [
            ['Connecting to server... '],
            ['User found... '],
            ['Send user data to FBI... '],
            ['Data sending... '],
            ['User reported. '],
          ];

message = 0;
len = messages.length;
time = 0;
var i = 0;


for (; i < len; ) {
  var time = time + 5000;
  setTimeout(function(){
  myfunction();
  }, time);
  i++;
}



function myfunction(){
  var str = messages[message][0],
      i = 0,
      isTag,
      text;


  // found on the net
  (function type() {
      text = str.slice(0, ++i);
      if (text === str) return;

      document.getElementById('console').innerHTML = text;

      var char = text.slice(-1);
      if( char === '<' ) isTag = true;
      if( char === '>' ) isTag = false;

      if (isTag) return type();
      setTimeout(type, 80);
  }());
  message++;
}