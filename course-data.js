/* CODIX Academy: complete curriculum definitions and generated lesson material. */
(function(){
const counts={"C":15,"C++":20,"C#":17,"Python":18,"Java":18,"JavaScript":17,"TypeScript":14,"Go":14,"Rust":20,"Ruby":13,"PHP":14,"Swift":16,"Kotlin":15,"Dart":13,"Lua":10,"R":14,"Julia":13,"Scala":16,"Perl":12,"Visual Basic":12,"HTML":9,"CSS":10,"SCSS":9,"Sass":8,"Less":7,"JSX":8,"TSX":9,"Vue SFC":11,"Svelte":11,"Astro":10,"Elm":12,"PureScript":14,"CoffeeScript":8,"Objective-C":13,"Groovy":12,"Haskell":18,"OCaml":16,"F#":15,"Clojure":15,"Elixir":15,"Erlang":15,"Scheme":12,"Common Lisp":15,"Racket":13,"Nim":13,"Zig":15,"D":14,"Crystal":12,"Odin":13,"Ada":15,"x86 Assembly":18,"x86-64 Assembly":18,"ARM Assembly":17,"AArch64 Assembly":17,"RISC-V Assembly":16,"WebAssembly":14,"Forth":10,"Fortran":13,"COBOL":12,"Pascal":11,"SQL":12,"PL/SQL":13,"T-SQL":13,"PL/pgSQL":12,"GraphQL":10,"SPARQL":9,"Cypher":9,"XQuery":9,"XPath":8,"Datalog":9,"MATLAB":13,"Wolfram Language":14,"SAS":13,"Stata":12,"Octave":11,"Scilab":11,"APL":12,"J":11,"Prolog":13,"Mercury":13,"GDScript":11,"HLSL":14,"GLSL":14,"ShaderLab":12,"WGSL":12,"Verilog":15,"SystemVerilog":16,"VHDL":15,"Chisel":14,"SystemC":13,"Bash":11,"PowerShell":13,"Batch":8,"AWK":9,"Tcl":10,"AutoHotkey":10,"AppleScript":9,"Scratch":8,"Blockly":8,"Logo":7};
const groups={
"Core Languages":["C","C++","C#","Python","Java","JavaScript","TypeScript","Go","Rust","Ruby","PHP","Swift","Kotlin","Dart","Lua","R","Julia","Scala","Perl","Visual Basic"],
"Web & App":["HTML","CSS","SCSS","Sass","Less","JSX","TSX","Vue SFC","Svelte","Astro","Elm","PureScript","CoffeeScript","Objective-C","Groovy"],
"Advanced":["Haskell","OCaml","F#","Clojure","Elixir","Erlang","Scheme","Common Lisp","Racket","Nim","Zig","D","Crystal","Odin","Ada"],
"System & Low-Level":["x86 Assembly","x86-64 Assembly","ARM Assembly","AArch64 Assembly","RISC-V Assembly","WebAssembly","Forth","Fortran","COBOL","Pascal"],
"Database & Data":["SQL","PL/SQL","T-SQL","PL/pgSQL","GraphQL","SPARQL","Cypher","XQuery","XPath","Datalog"],
"AI, Science & Mathematics":["MATLAB","Wolfram Language","SAS","Stata","Octave","Scilab","APL","J","Prolog","Mercury"],
"Game & Hardware":["GDScript","HLSL","GLSL","ShaderLab","WGSL","Verilog","SystemVerilog","VHDL","Chisel","SystemC"],
"Automation & Education":["Bash","PowerShell","Batch","AWK","Tcl","AutoHotkey","AppleScript","Scratch","Blockly","Logo"]};
const tracks={
"Core Languages":["언어와 개발 환경","기본 문법과 프로그램 구조","변수와 자료형","연산자와 표현식","조건 분기","반복과 흐름 제어","배열과 컬렉션","문자열 처리","함수와 모듈화","스코프와 메모리 모델","자료구조 활용","객체와 추상화","오류와 예외 처리","파일과 입출력","라이브러리와 패키지","테스트와 디버깅","실전 응용 설계","종합 프로젝트"],
"Web & App":["기술의 역할과 실행 환경","문서·컴포넌트 구조","기본 문법과 선언","속성·선택자·표현식","레이아웃과 화면 구성","상태와 이벤트 처리","컴포넌트·재사용 구조","데이터 전달과 바인딩","라우팅과 화면 전환","접근성과 반응형 설계","성능과 최적화","도구와 빌드 과정","테스트와 디버깅","배포와 운영","실전 웹 프로젝트"],
"Advanced":["패러다임과 개발 환경","기본 표현식과 타입","함수와 순수성","패턴 매칭과 분기","불변 데이터와 컬렉션","고차 함수와 합성","재귀와 꼬리 호출","타입 시스템 심화","제네릭과 추상화","모듈과 패키지","오류 모델링","지연 평가와 실행 모델","동시성과 병렬성","테스트와 속성 검증","성능과 최적화","실전 프로젝트"],
"System & Low-Level":["컴퓨터 구조와 실행 모델","레지스터·명령어·주소","데이터 표현과 메모리","산술·논리 명령과 연산","분기와 제어 흐름","스택과 함수 호출 규약","포인터·주소 지정·메모리 접근","입출력과 시스템 인터페이스","어셈블·링크·실행 과정","디버깅과 추적","최적화와 성능 분석","운영체제와 하드웨어 연계","실전 시스템 프로젝트"],
"Database & Data":["데이터 모델과 실행 환경","스키마와 데이터 구조","조회와 필터링","정렬·그룹화·집계","관계·연결·경로 탐색","삽입·수정·삭제","함수·연산·표현식","트랜잭션과 일관성","인덱스와 성능","권한과 보안","응용 프로그램 연동","테스트와 데이터 품질","실전 데이터 프로젝트"],
"AI, Science & Mathematics":["도구와 계산 환경","기본 문법과 데이터 표현","벡터·행렬·배열","함수와 수치 연산","시각화와 탐색","통계와 확률 기초","수치 해석과 최적화","데이터 전처리","모델·알고리즘 적용","결과 검증과 재현성","성능과 대규모 계산","실전 분석 프로젝트"],
"Game & Hardware":["분야와 실행 파이프라인","기초 문법과 데이터","좌표·벡터·행렬","상태와 제어 흐름","리소스·메모리·버퍼","렌더링 또는 회로 구조","이벤트·동기화·타이밍","재사용 구조와 모듈","디버깅과 시뮬레이션","성능·정확성 검증","플랫폼 통합","실전 제작 프로젝트"],
"Automation & Education":["도구와 실행 환경","명령·블록·스크립트 구조","변수와 데이터","조건과 분기","반복과 자동화 흐름","함수·재사용·모듈","파일과 시스템 작업","입력·출력·프로세스","오류 처리와 안전성","스케줄링과 운영","테스트와 디버깅","실전 자동화 프로젝트"]};
const custom={
"C":[["C 언어와 개발 환경",["프로그래밍과 C 언어","개발 환경 준비하기","첫 번째 C 프로그램","컴파일과 실행 과정"]],["변수와 자료형",["변수와 상수","정수형과 실수형","문자형과 자료형 변환","sizeof와 자료형 범위"]],["연산자와 표현식",["산술·대입 연산자","비교·논리 연산자","증감·비트 연산자","연산자 우선순위"]],["조건문",["if와 if-else","중첩 조건문","switch문","조건식 설계 연습"]],["반복문",["while문과 do-while문","for문","중첩 반복문","break와 continue"]],["배열",["배열의 구조와 선언","배열 초기화와 순회","다차원 배열","배열과 함수"]],["문자열",["문자 배열과 널 문자","문자열 입력과 출력","문자열 라이브러리","문자열 처리 실습"]],["함수",["함수 선언과 정의","매개변수와 반환값","지역 변수와 전역 변수","재귀 함수","함수 설계와 분할"]],["포인터 기초",["메모리 주소 이해하기","포인터 선언과 역참조","포인터와 배열","포인터와 함수","const 포인터 기초"]],["포인터 심화와 메모리",["포인터 연산","이중 포인터","포인터 배열과 배열 포인터","함수 포인터","메모리 구조와 수명"]],["구조체와 공용체",["구조체 선언과 사용","구조체 배열과 포인터","중첩 구조체","공용체와 열거형"]],["동적 메모리 관리",["스택과 힙 이해하기","malloc과 calloc","realloc과 free","메모리 누수와 안전한 관리"]],["파일 입출력",["파일 포인터와 fopen","텍스트 파일 읽기·쓰기","바이너리 파일 처리","파일 오류와 예외 상황"]],["전처리기와 다중 파일",["헤더 파일과 include","매크로와 조건부 컴파일","여러 소스 파일 구성","빌드와 링크 기초"]],["종합 프로젝트와 실전 응용",["프로젝트 구조 설계","자료구조 활용","디버깅과 테스트","코드 품질 개선","최종 프로젝트 완성"]]],
"Python":[["Python 시작하기",["프로그래밍과 Python","개발 환경과 실행","첫 번째 프로그램"]],["변수와 기본 자료형",["변수와 이름 규칙","숫자·문자열·불리언","형 변환과 입력"]],["연산자와 문자열",["산술·비교 연산자","논리 연산자","문자열 다루기","포맷팅"]],["조건문",["if와 elif","조건식 구성","중첩 조건문"]],["반복문",["for와 range","while","break와 continue","반복문 중첩"]],["자료구조 기초",["리스트","튜플","세트","딕셔너리"]],["함수",["함수 정의와 호출","매개변수와 반환값","기본값·키워드 인자","람다와 스코프"]],["모듈과 패키지",["import 사용법","표준 라이브러리","패키지와 pip"]],["파일 입출력",["파일 열기와 닫기","with 문","텍스트·CSV 파일"]],["예외 처리",["오류와 예외","try·except","else·finally와 사용자 예외"]],["객체지향 프로그래밍",["클래스와 객체","속성과 메서드","상속과 오버라이딩","캡슐화 기초"]],["이터레이터와 제너레이터",["반복 가능한 객체","이터레이터 프로토콜","yield와 제너레이터"]],["컴프리헨션과 고급 문법",["리스트 컴프리헨션","딕셔너리·세트 컴프리헨션","언패킹과 데코레이터 기초"]],["타입 힌트와 코드 품질",["타입 힌트","docstring과 주석","가상 환경과 의존성"]],["테스트와 디버깅",["디버깅 기초","assert와 unittest","로그 활용"]],["네트워크와 데이터 처리",["JSON 처리","HTTP 요청 개념","데이터 직렬화"]],["동시성 기초",["프로세스와 스레드 개념","비동기 프로그래밍 맛보기","async와 await"]],["실전 프로젝트",["요구사항과 설계","기능 구현","테스트와 리팩터링","프로젝트 정리"]]]
};
const chapterNames=["핵심 개념 이해하기","문법과 구성 요소 살펴보기","예제로 동작 원리 확인하기","직접 적용하고 응용하기"];
const groupDescriptions={
"Core Languages":"프로그램의 입력·처리·출력 흐름을 이해하고, 문법을 작은 실행 단위로 나눠 연습해.",
"Web & App":"브라우저 또는 앱 런타임에서 문서·화면·상태가 어떻게 연결되는지 살펴보고 접근성과 반응형 동작까지 다뤄.",
"Advanced":"표현식의 의미와 타입·평가 전략을 이해하고, 추상화와 함수형·고급 언어 기능을 작은 예제로 검증해.",
"System & Low-Level":"명령어와 데이터가 메모리 및 실행 장치에서 어떻게 움직이는지 이해하고, 시뮬레이터와 디버거로 검증해.",
"Database & Data":"데이터 구조와 질의·변환·일관성 원리를 배우고, 작은 데이터셋으로 결과를 검증해.",
"AI, Science & Mathematics":"수학적 개념을 계산 가능한 형태로 표현하고, 입력 데이터·알고리즘·결과 해석을 함께 연습해.",
"Game & Hardware":"좌표·상태·시간·리소스의 관계를 이해하고, 실행 결과를 시각화하거나 시뮬레이션해 확인해.",
"Automation & Education":"반복 작업을 명확한 단계로 분해하고, 입력 검증·오류 처리·안전한 실행을 포함한 자동화 흐름을 만들어."};
function makeChapter(topic,group,lessonNo,lessonTitle,chapterNo,chapterTitle){
const objective=lessonTitle+"의 핵심 원리와 사용 목적을 이해하고, "+chapterTitle+"을(를) 직접 확인하는 것";
const context=groupDescriptions[group];
const title=chapterNo+"-"+(chapterNo===1?1:chapterNo);
const body="이번 챕터에서는 "+topic+"의 '"+lessonTitle+"'을(를) 학습해. "+context+" 먼저 "+lessonTitle+"이 해결하는 문제와 사용 시점을 파악하고, 문법이나 구성 요소가 어떤 역할을 하는지 연결해서 이해해. 단순히 이름을 외우기보다 입력, 처리, 결과가 어떻게 이어지는지 설명할 수 있어야 해.";
const example="작은 예제를 만들 때는 먼저 목표와 입력값을 적고, "+lessonTitle+"을(를) 적용한 뒤 예상 결과와 실제 결과를 비교해. 한 번에 여러 요소를 바꾸지 말고 한 가지 조건씩 바꾸며 동작 차이를 기록해.";
const exercise="연습 과제: "+topic+"에서 "+lessonTitle+"을(를) 사용하는 아주 작은 사례를 설계해. (1) 해결할 문제를 한 문장으로 적기 (2) 필요한 데이터와 처리 단계 나누기 (3) 예상 결과 기록하기 (4) 경계 조건을 바꿔 다시 확인하기.";
const q=[
{question:"이번 챕터에서 가장 먼저 확인해야 할 것은 무엇일까?",options:["기능의 목적과 적용할 문제를 파악한다","모든 문법을 한 번에 암기한다","검증 없이 가장 복잡한 예제를 작성한다","오류가 나면 원인을 확인하지 않고 코드를 지운다"],answer:0,explanation:"기능이 해결하는 문제와 사용 시점을 알아야 올바르게 적용할 수 있어."},
{question:"예제를 분석할 때 가장 좋은 방법은?",options:["입력·처리·예상 결과를 나누고 실행 결과와 비교한다","코드를 읽지 않고 결과를 추측한다","여러 조건을 동시에 바꾼다","실행 결과가 다르면 무조건 도구 탓으로 돌린다"],answer:0,explanation:"입력, 처리 과정, 결과를 분리하면 동작 원인을 추적하기 쉬워."},
{question:"학습한 기능을 제대로 이해했는지 확인하는 방법은?",options:["조건을 바꾼 새 사례에 적용하고 결과를 설명한다","예제 화면만 보고 넘어간다","정답 코드를 복사한 뒤 실행하지 않는다","이름만 기억하고 사용 목적은 생략한다"],answer:0,explanation:"새로운 조건에 적용하고 결과를 설명할 수 있어야 이해했다고 볼 수 있어."}
];
return {number:chapterNo,title:chapterTitle,objective,body,example,exercise,quiz:q};
}
function buildCourse(topic){
const group=Object.keys(groups).find(g=>groups[g].includes(topic));
if(!group)return null;
const count=counts[topic]||10;
const customPlan=custom[topic];
const titles=customPlan?customPlan.map(x=>x[0]):tracks[group].slice(0,count);
const lessons=[];
for(let i=0;i<count;i++){
const lessonTitle=titles[i]||("심화 응용 "+(i+1));
const names=customPlan?customPlan[i][1]:chapterNames.slice(0,(i%3===0)?4:3);
const chapters=names.map((n,j)=>makeChapter(topic,group,i+1,lessonTitle,j+1,n));
const summary=topic+" "+lessonTitle+" 강의에서 배운 핵심 개념을 정리하고, 실제 상황에 적용하는 능력을 확인해.";
const finalQuiz=Array.from({length:10},(_,j)=>({question:["이번 강의의 핵심 개념을 적용하기 전에 가장 먼저 할 일은?","예제의 실행 결과가 예상과 다를 때 가장 적절한 접근은?","배운 기능을 새로운 문제에 적용할 때 중요한 것은?","여러 단계로 이루어진 문제를 다루는 좋은 방법은?","학습한 개념을 검증하는 방법으로 알맞은 것은?"][j%5],options:["요구사항과 입력·출력 조건을 먼저 정리한다","코드를 무작정 크게 늘린다","검증을 생략하고 결과를 가정한다","오류 메시지를 무시한다"],answer:0,explanation:"문제 조건을 먼저 정리하고, 작은 단계로 구현·검증하는 것이 안정적인 접근이야."}));
lessons.push({number:i+1,title:lessonTitle,chapters,summary,finalQuiz});
}
return {topic,group,count,description:groupDescriptions[group],lessons};
}
window.CODIX_COURSES={counts,groups,tracks,buildCourse};
})();