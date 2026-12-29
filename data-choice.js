/* 选择题题库：整理自《模拟题-选择题-含答案.pdf》，共 116 题 */
window.QUIZ_CHOICE = [
  /* ================= 第 1 章 C 语言概述 ================= */
  {
    id: "c001", number: 1, chapter: 1,
    stem: "C 语言规定，一个程序必须有一个主函数，其函数名是（ ）。",
    options: ["void", "main", "break", "continue"],
    answer: 1,
    explain: "C 程序从 main 函数开始执行，每个程序有且仅有一个 main 函数。void、break、continue 都是关键字，不能用作主函数名。"
  },
  {
    id: "c002", number: 2, chapter: 1,
    stem: "以下叙述正确的是（ ）。",
    options: [
      "一个 C 语言的源程序可以有多个 main() 函数。",
      "C 语言源程序不区分大小写。",
      "一个 C 语言源程序经过编译就可以执行了。",
      "C 程序中的变量必须先定义，后使用。"
    ],
    answer: 3,
    explain: "C 程序有且仅有一个 main 函数，且区分大小写；源程序需经过编译、连接后才能执行；变量遵循“先定义，后使用”。"
  },
  {
    id: "c003", number: 3, chapter: 1,
    stem: "在以下关于 C 语言的不严格的叙述中，错误的说法是（ ）。",
    options: [
      "在 C 语言中不用区分大写字母和小写字母，大小写字母意义相同",
      "C 语言中的关键字是一些具有固定含义的标识符",
      "C 语言程序是以函数为基本组成单位",
      "同一个运算符号在不同的场合可以有不同的含义"
    ],
    answer: 0,
    explain: "C 语言严格区分大小写，例如 main 与 Main、int 与 Int 含义完全不同。"
  },
  {
    id: "c004", number: 4, chapter: 1,
    stem: "C 语言中用于结构化程序设计的三种基本结构是（ ）。",
    options: [
      "顺序结构、选择结构、循环结构",
      "if、switch、break",
      "for、while、do-while",
      "if、for、continue"
    ],
    answer: 0,
    explain: "结构化程序设计的三种基本结构是顺序结构、选择结构和循环结构，其余选项都是具体的语句或关键字。"
  },
  {
    id: "c005", number: 5, chapter: 1,
    stem: "以下叙述中错误的是（ ）。",
    options: [
      "计算机不能执行用 C 语言编写的源程序",
      "一个 C 程序有且仅有一个 main 函数",
      "C 程序的运行是从 main 函数开始的",
      "C 程序中只允许包含一个函数"
    ],
    answer: 3,
    explain: "一个 C 程序可以由多个函数组成，但必须有且仅有一个 main 函数作为执行入口。"
  },
  {
    id: "c006", number: 6, chapter: 1,
    stem: "用 C 语言编写的程序是（ ）。",
    options: ["目标程序", "可执行程序", "源程序", "main 程序"],
    answer: 2,
    explain: "用 C 语言编写的程序称为源程序，扩展名通常为 .c；经编译生成目标程序，再连接生成可执行程序。"
  },
  {
    id: "c007", number: 7, chapter: 1,
    stem: "关于 C 语言语句的叙述，正确的是（ ）。",
    options: [
      "C 语言语句必须以“;”结束。",
      "C 语言语句必须以“。”结束。",
      "任何一个 C 程序中的所有语句都必须执行一次。",
      "书写时，每条 C 语句必须各占一行。"
    ],
    answer: 0,
    explain: "C 语句以分号作为结束符；语句不一定要执行（如分支中未选中的语句），也不要求每条语句单独占一行。"
  },
  {
    id: "c008", number: 8, chapter: 1,
    stem: "C 语言的源程序必须通过（ ）和连接后，才能被计算机执行。",
    options: ["翻译", "解释", "编译", "格式化"],
    answer: 2,
    explain: "C 是编译型语言，源程序先经编译器编译为目标文件，再由连接器连接成可执行程序。"
  },

  /* ================= 第 2 章 数据类型、运算符与表达式 ================= */
  {
    id: "c009", number: 9, chapter: 2,
    stem: "下列选项中合法的标识符是（ ）。",
    options: ["_name1", "-NAME", "#name", "n*ame"],
    answer: 0,
    explain: "C 标识符只能由字母、数字和下划线组成，且不能以数字开头。_name1 合法，其余含有非法字符 -、#、*。"
  },
  {
    id: "c010", number: 10, chapter: 2,
    stem: "在 C 语言中，用关键字（ ）定义字符型变量。",
    options: ["int", "char", "double", "float"],
    answer: 1,
    explain: "char 用于定义字符型变量；int 定义整型，float 定义单精度浮点型，double 定义双精度浮点型。"
  },
  {
    id: "c011", number: 11, chapter: 2,
    stem: "下列可以正确表示字符型常量的是（ ）。",
    options: [`"a"`, `'\\t'`, `"\\n"`, `297`],
    answer: 1,
    explain: "字符常量用单引号括起单个字符，'\\t' 是合法的转义字符常量。双引号括起的是字符串常量，297 是整型常量。"
  },
  {
    id: "c012", number: 12, chapter: 2,
    stem: "执行 `int x=4,y; y=x--;` 后，x 的值是（ ）。",
    options: ["0", "3", "5", "4"],
    answer: 1,
    explain: "x-- 是后缀自减：先把 x 的原值 4 赋给 y，再让 x 自减 1，所以 y=4，x=3。"
  },
  {
    id: "c013", number: 13, chapter: 2,
    stem: "已知 ch 是字符型变量，下面正确的赋值语句是（ ）。",
    options: [`ch='a+b';`, `ch="abc";`, `ch='7';`, `ch="\\n";`],
    answer: 2,
    explain: "字符型变量只能存放一个字符，'7' 是合法的字符常量。'a+b' 含多个字符，双引号括起的是字符串，不能赋给 char 变量。"
  },
  {
    id: "c014", number: 14, chapter: 2,
    stem: "已知 `int x=1,y=2,z=3;` 执行 `z=x; x=y; y=z;` 后，x、y、z 的值是（ ）。",
    options: ["x=1, y=2, z=3", "x=2, y=1, z=1", "x=2, y=3, z=1", "x=2, y=3, z=2"],
    answer: 1,
    explain: "借助 z 交换 x 与 y：z=x 后 z=1；x=y 后 x=2；y=z 后 y=1。最终 x=2，y=1，z=1。"
  },
  {
    id: "c015", number: 15, chapter: 2,
    stem: "设有定义 `int k=0;`，以下选项的表达式中与其它三个表达式的值不同的是（ ）。",
    options: ["k++", "k+=1", "++k", "k+1"],
    answer: 0,
    explain: "k 初值为 0：k++ 的表达式值为 0；k+=1、++k、k+1 的表达式值都为 1。"
  },
  {
    id: "c016", number: 16, chapter: 2,
    stem: "已知 'a' 的 ASCII 码是 97，表达式 `3+2.0/4+'a'` 的值是（ ）。",
    options: ["100.5", "100", "98", "'a'"],
    answer: 0,
    explain: "2.0/4 进行浮点除法得 0.5，'a' 参与运算时取 ASCII 码 97，所以 3+0.5+97=100.5。"
  },
  {
    id: "c017", number: 17, chapter: 2,
    stem: "设变量已正确定义，以下赋值语句不正确的是（ ）。",
    options: ["a+b=c;", "c=a+b;", "a+=b;", "a=(b=c);"],
    answer: 0,
    explain: "赋值号左边必须是可修改的左值（变量），a+b 是表达式，不能作为赋值目标。"
  },
  {
    id: "c018", number: 18, chapter: 2,
    stem: "设 `int a=1,b=2;` 则执行 `b=a/b;` 语句后，b 的结果是（ ）。",
    options: ["0", "2.5", "2", "3"],
    answer: 0,
    explain: "a 和 b 都是整型，1/2 进行整数除法，结果向零取整为 0，再赋给 b，所以 b=0。"
  },
  {
    id: "c019", number: 19, chapter: 2,
    stem: "设 `int a=3;` 执行语句 `a*=a;` 后，a 的值是（ ）。",
    options: ["18", "12", "9", "3"],
    answer: 2,
    explain: "a*=a 等价于 a=a*a，即 3*3=9。"
  },
  {
    id: "c020", number: 20, chapter: 2,
    stem: "以下程序的输出结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int i = 8, j = 10, m, n;
    m = ++i;
    n = j++;
    printf("%d,%d,%d,%d\\n", i, j, m, n);
    return 0;
}`,
    options: ["8,10,9,11", "9,10,9,11", "9,11,9,10", "9,11,8,10"],
    answer: 2,
    explain: "m=++i 先自增再赋值：i 变为 9，m=9；n=j++ 先赋值再自增：n=10，j 变为 11。输出 9,11,9,10。"
  },
  {
    id: "c021", number: 21, chapter: 2,
    stem: "若有代数式 8xy/(bc)，则正确的 C 语言表达式是（ ）。",
    options: ["8xy/bc", "8*x*y/b*c", "8*x*y/(b*c)", "8xy/b*c"],
    answer: 2,
    explain: "乘号不能省略；分母 bc 是一个整体，必须加括号写成 (b*c)。否则 8*x*y/b*c 会按从左到右计算成 (8xy/b)*c。"
  },
  {
    id: "c022", number: 22, chapter: 2,
    stem: "若有以下程序段，则执行后，c3 中的值是（ ）。",
    code: `int c1 = 1, c2 = 2, c3;
c3 = 1 / c2 * c1;`,
    options: ["1", "0.5", "0", "2"],
    answer: 2,
    explain: "1 和 c2 都是整型，1/2 的整数除法结果为 0，再乘 c1 仍为 0。"
  },
  {
    id: "c023", number: 23, chapter: 2,
    stem: "阅读以下程序，当输入数据的形式为 `25，13，10<回车>`（逗号为全角中文逗号），程序的输出结果为（ ）。",
    code: `#include <stdio.h>
int main() {
    int x, y, z;
    scanf("%d%d%d", &x, &y, &z);
    printf("x+y+z=%d\\n", x + y + z);
    return 0;
}`,
    options: ["x+y+z=48", "x+y+z=35", "x+z=35", "不确定值"],
    answer: 3,
    explain: "格式串 %d%d%d 之间没有逗号，输入中的全角逗号不是空白字符。读入 25 后匹配失败，y、z 未被赋值，输出值不确定。"
  },

  /* ================= 第 3 章 顺序结构 ================= */
  {
    id: "c024", number: 24, chapter: 3,
    stem: "putchar 函数可以向终端输出一个（ ）。",
    options: ["整型变量表达式", "实型变量值", "字符串", "字符"],
    answer: 3,
    explain: "putchar(c) 向终端输出一个字符；输出字符串常用 puts 或 printf。"
  },
  {
    id: "c025", number: 25, chapter: 3,
    stem: "已知 `int a,b;` 用语句 `scanf(\"%d%d\",&a,&b);` 输入 a、b 的值时，不能用作输入分隔符的是（ ）。",
    options: ["逗号", "空格", "回车", "Tab"],
    answer: 0,
    explain: "%d 会自动跳过空白字符（空格、回车、Tab），但不会跳过逗号，所以逗号不能作为 %d%d 的分隔符。"
  },
  {
    id: "c026", number: 26, chapter: 3,
    stem: "当输入数据为 `2,3,4` 时，以下程序段的输出结果为（ ）。",
    code: `int x, y, z;
scanf("%d,%d,%d", &x, &y, &z);
printf("x+y+z=%d\\n", x + y + z);`,
    options: ["x+y+z=9", "x+y+z=7", "2+3+4=9", "不确定值"],
    answer: 0,
    explain: "格式串 \"%d,%d,%d\" 中的逗号与输入中的逗号匹配，x=2、y=3、z=4，输出 x+y+z=9。"
  },
  {
    id: "c027", number: 27, chapter: 3,
    stem: "若变量已正确定义为 int 型，要给 a、b、c 输入数据，正确的输入语句是（ ）。",
    options: [
      "read(a,b,c);",
      "scanf(\"%d%d%d\",a,b,c);",
      "scanf(\"%d%d%d\",%a,%b,%c);",
      "scanf(\"%d%d%d\",&a,&b,&c);"
    ],
    answer: 3,
    explain: "scanf 的地址表列需要传变量的地址，应写成 &a、&b、&c；C 语言中没有 read 输入语句。"
  },
  {
    id: "c028", number: 28, chapter: 3,
    stem: "运行程序段 `char c1='A'; printf(\"%c%d\",c1,c1);` 输出结果是（ ）。",
    options: ["AB", "AA", "A65", "65A"],
    answer: 2,
    explain: "%c 按字符输出 'A'，%d 输出 'A' 的 ASCII 码 65，所以结果是 A65。"
  },
  {
    id: "c029", number: 29, chapter: 3,
    stem: "若有说明 `char c1='D';` 以下能输出字母 'd' 的是（ ）。",
    options: [
      "printf(\"%d\",c1);",
      "printf(\"%c\",c1+32);",
      "printf(\"%c\",c1-32);",
      "printf(\"%d\",c1+32);"
    ],
    answer: 1,
    explain: "大写字母的 ASCII 码比对应小写字母小 32，'D'+32='d'，再用 %c 按字符输出。"
  },
  {
    id: "c030", number: 30, chapter: 3,
    stem: "若有 `int a,b; float c;`，要给 a、b、c 输入数据，正确的输入语句是（ ）。",
    options: [
      "read(a,b,c);",
      "scanf(\"%d%d%c\",a,b,c);",
      "scanf(\"%d%d%f\",%a,%b,%c);",
      "scanf(\"%d%d%f\",&a,&b,&c);"
    ],
    answer: 3,
    explain: "整型用 %d、float 用 %f，且每个变量前都要加取地址符 &。"
  },
  {
    id: "c031", number: 31, chapter: 3,
    stem: "若有变量定义 `char ch;` 则下列给 ch 输入字符的语句正确的是（ ）。",
    options: ["ch=getchar();", "getchar(ch);", "ch=getchar;", "scanf(\"%c\",ch);"],
    answer: 0,
    explain: "getchar() 无参数，返回读入的一个字符，应写成 ch=getchar();。scanf 输入字符需要传地址 &ch。"
  },
  {
    id: "c032", number: 32, chapter: 3,
    stem: "以下程序的输出结果是（ ）。",
    code: `int main() {
    int a = 9, b = 18;
    printf("%d+%d\\n", a, b);
    return 0;
}`,
    options: ["27", "9,18", "a=9,b=18", "9+18"],
    answer: 3,
    explain: "格式串 \"%d+%d\\n\" 中的加号是普通字符，会原样输出，两个 %d 分别被 9 和 18 替换，结果为 9+18。"
  },
  {
    id: "c033", number: 33, chapter: 3,
    stem: "运行程序段 `char c1='A'; printf(\"%c\",c1+5);` 输出结果是（ ）。",
    options: ["A", "F", "65", "70"],
    answer: 1,
    explain: "'A' 的 ASCII 码是 65，加 5 得 70，对应字符 'F'，%c 输出字符 F。"
  },
  {
    id: "c034", number: 34, chapter: 3,
    stem: "以下程序的输出结果是（ ）。",
    code: `int main() {
    int n = 1234;
    printf("%d\\n", n / 10 % 10);
    return 0;
}`,
    options: ["12", "3", "123", "234"],
    answer: 1,
    explain: "n/10=123，123%10=3，即取出十位上的数字 3。"
  },
  {
    id: "c035", number: 35, chapter: 3,
    stem: "有定义语句 `int a,b;`，若要通过 `scanf(\"%d，%d\",&a,&b);`（格式串中含全角逗号）使变量 a 得到 6、变量 b 得到 5，下面输入形式中错误的是（ ）。（注：口代表空格）",
    options: ["6，5<回车>", "6，口口5<回车>", "6 5<回车>", "6，<回车>5<回车>"],
    answer: 2,
    explain: "格式串要求两个 %d 之间必须出现全角逗号。C 选项用空格代替逗号，匹配失败，b 不能正确读入。"
  },
  {
    id: "c036", number: 36, chapter: 3,
    stem: "在 C 语言中，输入操作是由库函数（ ）完成的。",
    options: ["printf()", "scanf()", "fabs()", "pow()"],
    answer: 1,
    explain: "scanf() 是格式化输入函数；printf() 是格式化输出函数，fabs() 求绝对值，pow() 求幂。"
  },
  {
    id: "c037", number: 37, chapter: 3,
    stem: "在 C 语言中，输出操作是由库函数（ ）完成的。",
    options: ["printf()", "scanf()", "fabs()", "pow()"],
    answer: 0,
    explain: "printf() 是格式化输出函数，向标准输出设备输出数据。"
  },

  /* ================= 第 4 章 选择结构程序设计 ================= */
  {
    id: "c038", number: 38, chapter: 4,
    stem: "能正确表达关系 x≥y≥z 的 C 语言表达式是（ ）。",
    options: ["x≥y≥z", "x≥y&&y≥z", "x>=y&&y>=z", "x>=y||y>=z"],
    answer: 2,
    explain: "C 语言中关系运算符要写成 >=，并且 x≥y≥z 必须用逻辑与 && 连接成两个独立的关系表达式。"
  },
  {
    id: "c039", number: 39, chapter: 4,
    stem: "如果执行 `if(x>3) printf(\"A\"); else printf(\"B\");` 后，屏幕上显示的是 B，则 x>3 的值是（ ）。",
    options: ["真", "1", "假", "3"],
    answer: 2,
    explain: "显示 B 说明执行了 else 分支，即 if 的条件 x>3 不成立，值为假（0）。"
  },
  {
    id: "c040", number: 40, chapter: 4,
    stem: "若有 `int a=3,b=4,c=5;` 以下选项中值为 0 的是（ ）。",
    options: ["a+b>c&&b==c", "a||b+c", "a>b||b<c", "c-a<b"],
    answer: 0,
    explain: "a+b>c 为 7>5（真），b==c 为 4==5（假），真&&假 得 0。其余选项的值都为 1。"
  },
  {
    id: "c041", number: 41, chapter: 4,
    stem: "若 a=10，b=20，则表达式 `a>b?a:a+b` 的值是（ ）。",
    options: ["30", "10", "20", "0"],
    answer: 0,
    explain: "条件 a>b 为假，条件运算符取冒号后的表达式 a+b，即 10+20=30。"
  },
  {
    id: "c042", number: 42, chapter: 4,
    stem: "设 `int a=2,b;` 则执行 `b=!a&&1;` 语句后，b 的结果是（ ）。",
    options: ["0", "1", "2", "3"],
    answer: 0,
    explain: "!a 即 !2，值为 0；0&&1 的结果为 0，所以 b=0。"
  },
  {
    id: "c043", number: 43, chapter: 4,
    stem: "执行以下程序段，若输入数据为 -6，则输出结果是（ ）。",
    code: `int x;
scanf("%d", &x);
if (x < 0) x = -x;
printf("%d", x);`,
    options: ["-6", "0", "6", "不确定值"],
    answer: 2,
    explain: "输入 -6 满足 x<0，执行 x=-x 后 x 变为 6，输出 6。"
  },
  {
    id: "c044", number: 44, chapter: 4,
    stem: "判断 char 型变量 cl 是否为大写字母的正确表达式是（ ）。",
    options: [
      "'A'<=cl<='Z'",
      "(cl>=A)&&(cl<=Z)",
      "('A'>=cl)||('Z'<=cl)",
      "(cl>='A')&&(cl<='Z')"
    ],
    answer: 3,
    explain: "必须写成两个独立的关系表达式并用 && 连接，字符常量还要加单引号。"
  },
  {
    id: "c045", number: 45, chapter: 4,
    stem: "能正确表示“n 既是 3 的倍数又是 5 的倍数”的表达式是（ ）。",
    options: ["n%3==0||n%5==0", "n%3==0&&n%5==0", "n%3=0, n%5=0", "n%3=0&&n%5=0"],
    answer: 1,
    explain: "“既是……又是……”表示同时成立，用逻辑与 &&；判断相等要用关系运算符 ==，而不是赋值号 =。"
  },
  {
    id: "c046", number: 46, chapter: 4,
    stem: "执行以下程序段后的输出是（ ）。",
    code: `int i = -1;
if (i <= 0) printf("****\\n")
e1se printf("####\\n");`,
    options: ["****", "有语法错，不能正确执行", "-1", "####"],
    answer: 1,
    explain: "else 被误写成了 e1se（数字 1），并且上一行 printf 后缺少分号，存在语法错误，程序无法正确编译执行。"
  },

  /* ================= 第 5 章 循环结构程序设计 ================= */
  {
    id: "c047", number: 47, chapter: 5,
    stem: "若 i、j 已定义为 int 类型，则以下程序段中内循环体的执行次数是（ ）。",
    code: `for (i = 5; i > 0; i--)
    for (j = 0; j < 4; j++) {
        ...
    }`,
    options: ["4", "5", "20", "9"],
    answer: 2,
    explain: "外层循环 i=5,4,3,2,1 共 5 次，每次内层循环 j=0~3 共 4 次，内循环体共执行 5×4=20 次。"
  },
  {
    id: "c048", number: 48, chapter: 5,
    stem: "执行 `int i; for(i=0;i<=10;i++) printf(\"*\");` 将输出（ ）个“*”。",
    options: ["10", "0", "11", "12"],
    answer: 2,
    explain: "i 从 0 到 10（含 10），循环体共执行 11 次，输出 11 个 *。"
  },
  {
    id: "c049", number: 49, chapter: 5,
    stem: "设 `int i, n=5;` 则执行 `for(i=n; i>0; i--) printf(\"%d\",i);` 语句后的输出结果是（ ）。",
    options: ["54321", "5432", "543210", "543"],
    answer: 0,
    explain: "i 依次取 5、4、3、2、1，每次输出当前 i，结果为 54321。"
  },
  {
    id: "c050", number: 50, chapter: 5,
    stem: "执行程序段 `int s=5; while(s>=0) s--;` 后，s 的值是（ ）。",
    options: ["5", "0", "1", "-1"],
    answer: 3,
    explain: "s 从 5 递减到 0 时仍满足 s>=0，继续执行 s-- 后 s 变为 -1，此时条件不成立，循环结束。"
  },
  {
    id: "c051", number: 51, chapter: 5,
    stem: "设有 `int i=0;` 下列语句不会出现死循环的是（ ）。",
    options: ["while(i<5) i--;", "for(i=1;i>0;i++);", "while(i=0) i++;", "while(i==0);"],
    answer: 2,
    explain: "C 中 while(i=0) 是赋值表达式，条件值恒为 0，循环体一次也不执行，不会死循环。其余选项条件始终为真。"
  },
  {
    id: "c052", number: 52, chapter: 5,
    stem: "设有 `int n=2;` 则循环语句 `while(n!=0) n--;` 的循环次数是（ ）。",
    options: ["1", "2", "0", "死循环"],
    answer: 1,
    explain: "n 初值为 2：第一次循环 n 变为 1，第二次循环 n 变为 0，随后条件不成立，共执行 2 次。"
  },
  {
    id: "c053", number: 53, chapter: 5,
    stem: "有程序段 `int k=10; while(k=0) k=k-1;` 下面描述中正确的是（ ）。",
    options: ["while 循环执行 10 次", "循环是无限循环", "循环体语句一次也不执行", "循环体语句执行一次"],
    answer: 2,
    explain: "while(k=0) 把 0 赋给 k，整个表达式的值为 0（假），循环条件一开始就不成立，循环体一次也不执行。"
  },
  {
    id: "c054", number: 54, chapter: 5,
    stem: "设有 `int i=6;` 则执行 `while(i>=0) { i--; if(i<4) break; }` 后，i 的值为（ ）。",
    options: ["3", "-1", "无穷循环", "0"],
    answer: 0,
    explain: "循环中 i 依次变为 5、4、3，当 i=3 时满足 i<4，执行 break 跳出循环，此时 i=3。"
  },
  {
    id: "c055", number: 55, chapter: 5,
    stem: "以下程序段的执行情况是（ ）。",
    code: `x = -1;
do {
    x = x * x;
} while (!x);`,
    options: ["是死循环", "循环执行二次", "循环执行一次", "有语法错误"],
    answer: 2,
    explain: "第一次执行后 x=1，!x 为 0（假），do-while 条件不成立，循环结束，共执行一次。"
  },
  {
    id: "c056", number: 56, chapter: 5,
    stem: "以下描述中正确的是（ ）。",
    options: [
      "while、do-while、for 循环中的循环体语句都至少被执行一次",
      "do-while 循环中，while(表达式)后面的分号可以省略",
      "while 循环体中，一定要有能使 while 后面表达式的值变为“假”的操作",
      "do-while 循环中，根据情况可以省略 while"
    ],
    answer: 2,
    explain: "while 循环可能一次也不执行；do-while 的 while(...) 后必须有分号；do-while 不能省略 while。要避免死循环，循环体中必须有使条件最终为假的操作。"
  },
  {
    id: "c057", number: 57, chapter: 5,
    stem: "下面程序段的运行结果是（ ）。",
    code: `int n = 0;
while (n <= 2) {
    printf("%d", n++);
}`,
    options: ["12", "01", "012", "有语法错"],
    answer: 2,
    explain: "n++ 先输出再加 1：依次输出 0、1、2；之后 n=3，不满足 n<=2，循环结束。"
  },

  /* ================= 第 6 章 数组 ================= */
  {
    id: "c058", number: 58, chapter: 6,
    stem: "下列说法正确的是（ ）。",
    options: [
      "在 C 语言中，数组的下标都是从 0 开始的。",
      "C 语言中的二维数组在内存中是按列存储的。",
      "在声明函数的二维数组形参时，可省略数组第二维的长度，但不能省略数组第一维的长度。",
      "定义数组的大小、访问数组元素时在下标中都可以使用变量或表达式。"
    ],
    answer: 0,
    explain: "C 数组下标从 0 开始；二维数组按行优先存储；二维数组形参可省略第一维，不能省略第二维；定义数组大小时不能使用变量（C89）。"
  },
  {
    id: "c059", number: 59, chapter: 6,
    stem: "下列说法不正确的是（ ）。",
    options: [
      "定义数组的大小、访问数组元素时在下标中都可以使用变量或表达式。",
      "在 C 语言中，数组名代表数组的首地址，即第一个元素在内存中的地址。",
      "数组做函数参数时，是将实参数组的首地址传给形参，形参数组和实参数组在内存中共享相同的存储单元，因此对形参数组元素值的修改也就相当于是对实参数组元素值的修改。",
      "在声明函数的一维数组形参时，通常不指定数组的大小，而用另一个形参来指定数组的大小。"
    ],
    answer: 0,
    explain: "访问数组元素时下标可以是变量或表达式，但定义数组大小时不能使用变量（C89 要求为常量表达式），所以 A 的说法不正确。"
  },
  {
    id: "c060", number: 60, chapter: 6,
    stem: "若有说明 `int a[][3]={1,2,3,4,5,6,7};` 则 a 数组第一维的大小是（ ）。",
    options: ["4", "2", "3", "无确定值"],
    answer: 2,
    explain: "每行 3 个元素，共 7 个初值，需要 3 行（前两行各 3 个，第三行 1 个，其余补 0），第一维大小为 3。"
  },
  {
    id: "c061", number: 61, chapter: 6,
    stem: "若要求从键盘读入含有空格字符的字符串，应使用函数（ ）。",
    options: ["scanf( )", "getc( )", "getchar( )", "gets( )"],
    answer: 3,
    explain: "gets() 可以读入一整行字符（包括空格），直到遇到回车；scanf(\"%s\") 遇空格即停止。"
  },
  {
    id: "c062", number: 62, chapter: 6,
    stem: "判断字符串 s1 是否大于字符串 s2，应当使用（ ）。",
    options: [
      "if(strcmp(s1,s2)>0)",
      "if(strcmp(s1,s2))",
      "if(strcmp(s2,s1)>0)",
      "if(s1>s2)"
    ],
    answer: 0,
    explain: "字符串比较要用 strcmp 函数，strcmp(s1,s2)>0 表示 s1 大于 s2；不能直接用 > 比较字符数组名。"
  },
  {
    id: "c063", number: 63, chapter: 6,
    stem: "以下错误的定义语句是（ ）。",
    options: [
      "int x[][3]={1,2,3,4};",
      "int x[4][3]={{1,2,3},{1,2,3},{1,2,3},{1,2,3}};",
      "int x[][3]={{0},{1},{1,2,3}};",
      "int x[4][]={{1,2,3},{1,2,3},{1,2,3},{1,2,3}};"
    ],
    answer: 3,
    explain: "定义二维数组时可以省略第一维长度，但不能省略第二维长度，所以 int x[4][] 是错误的。"
  },
  {
    id: "c064", number: 64, chapter: 6,
    stem: "以下对二维数组 a 的正确定义是（ ）。",
    options: ["double a[1][4];", "float a(3,4);", "int a[3][];", "float a(3)(4);"],
    answer: 0,
    explain: "二维数组定义格式为“类型 数组名[常量表达式1][常量表达式2]”，方括号不能写成圆括号，第二维也不能省略。"
  },
  {
    id: "c065", number: 65, chapter: 6,
    stem: "若用数组名作为函数调用时的实参，则传递给形参的是（ ）。",
    options: ["数组中全部元素的值", "数组的第一个元素值", "数组首地址", "数组元素的个数"],
    answer: 2,
    explain: "数组名作实参时，传递给形参的是数组首元素的地址，形参和实参共享同一段数组存储空间。"
  },

  /* ================= 第 7 章 函数 ================= */
  {
    id: "c066", number: 66, chapter: 7,
    stem: "C 语言规定：在一个源程序中，main 函数的位置（ ）。",
    options: [
      "必须在程序的最后",
      "必须在程序的最开始",
      "必须在系统调用的库函数的后面",
      "可以任意"
    ],
    answer: 3,
    explain: "main 函数的位置可以任意，程序总是从 main 函数开始执行，但若 main 调用了后面定义的函数，需要先声明函数原型。"
  },
  {
    id: "c067", number: 67, chapter: 7,
    stem: "下列说法中正确的是（ ）。",
    options: [
      "函数原型是一条语句，不包括函数体。",
      "无论何种情况，只要把用户自定义的所有函数都放在 main 函数的前面，就可以不用写函数原型了。",
      "在 C 语言中，只有当实参与其对应的形参同名时，才共占同一个存储单元，此时形参值的变化会影响到实参的值。",
      "函数只有一个返回值，所以不能有多个 return 语句。"
    ],
    answer: 0,
    explain: "函数原型是函数首部加分号的声明语句，不含函数体。函数可以有多条 return 语句；实参与形参各占独立存储单元，与是否同名无关。"
  },
  {
    id: "c068", number: 68, chapter: 7,
    stem: "以下程序有语法错误，有关错误原因的正确说法是（ ）。",
    code: `#include <stdio.h>
void prt_char(float x);
int main() {
    int G = 5, k;
    ......
    k = prt_char(G);
    ......
    return 0;
}
int prt_char(int x) {
    ......
}`,
    options: [
      "变量名不能使用大写字母",
      "函数原型和函数定义不匹配",
      "函数名不能使用下划线",
      "函数 prt_char(int x) 定义的位置不对，不能放在主函数 main() 的后面。"
    ],
    answer: 1,
    explain: "函数原型声明形参为 float，而函数定义中形参为 int，两者不一致；同时原型返回类型为 void，却用 k 接收返回值。"
  },
  {
    id: "c069", number: 69, chapter: 7,
    stem: "以下对 C 语言函数的有关描述中，正确的是（ ）。",
    options: [
      "函数必须有返回值，否则不能使用函数",
      "C 函数既可以嵌套定义又可以嵌套调用",
      "在 C 语言中，调用函数时，只能把实参的值传送给形参，形参的值不能传送给实参",
      "所有自定义函数只能由主函数调用"
    ],
    answer: 2,
    explain: "C 函数可以没有返回值（void），可以嵌套调用但不能嵌套定义，自定义函数也可以被其他函数调用。实参到形参是单向值传递。"
  },
  {
    id: "c070", number: 70, chapter: 7,
    stem: "以下程序执行后的输出结果是（ ）。",
    code: `void Fun(int v, int w) {
    int t;
    t = v;
    v = w;
    w = t;
}
int main() {
    int x = 1, y = 3, z = 2;
    if (x > y) Fun(x, y);
    else if (y > z) Fun(y, z);
    else Fun(x, z);
    printf("%d,%d,%d\\n", x, y, z);
    return 0;
}`,
    options: ["1,3,2", "1,2,3", "3,1,2", "2,3,1"],
    answer: 0,
    explain: "Fun 中是值传递，交换的只是形参 v、w，不会影响 main 中的 x、y、z，所以输出仍为 1,3,2。"
  },
  {
    id: "c071", number: 71, chapter: 7,
    stem: "若已定义的函数有返回值，则以下关于该函数调用的叙述中错误的是（ ）。",
    options: [
      "函数调用可以出现在表达式中",
      "函数调用可以作为独立的语句存在",
      "函数调用可以作为一个函数的实参",
      "函数调用可以作为一个函数的形参"
    ],
    answer: 3,
    explain: "函数调用可以出现在表达式、独立语句或作为实参中，但不能作为形参；形参只能是变量形式。"
  },
  {
    id: "c072", number: 72, chapter: 7,
    stem: "以下程序的输出结果是（ ）。",
    code: `#include <stdio.h>
int Func();
int i = 10;
int main() {
    int j = 1;
    j = Func();
    printf("%d,", j);
    j = Func();
    printf("%d", j);
    return 0;
}
int Func() {
    int k = 0;
    k = k + i;
    i = i + 10;
    return k;
}`,
    options: ["10,10", "0,0", "10,20", "20,20"],
    answer: 2,
    explain: "i 是全局变量。第一次调用：k=0+10=10，i 变为 20，返回 10；第二次调用：k=0+20=20，i 变为 30，返回 20。输出 10,20。"
  },
  {
    id: "c073", number: 73, chapter: 7,
    stem: "程序运行后的输出结果是（ ）。",
    code: `#include <stdio.h>
int Fun(int n) {
    if (n == 1) return 1;
    else return Fun(n - 1) + 1;
}
int main() {
    int i, j = 0;
    for (i = 1; i < 3; i++)
        j += Fun(i);
    printf("%d\\n", j);
    return 0;
}`,
    options: ["4", "3", "2", "1"],
    answer: 1,
    explain: "Fun(1)=1，Fun(2)=Fun(1)+1=2，循环 i=1、2，j=1+2=3。"
  },
  {
    id: "c074", number: 74, chapter: 7,
    stem: "下列说法正确的是（ ）。",
    options: [
      "递归算法的执行过程可分为递推和回归两个阶段。在递推阶段，必须要有终止递归的情况。",
      "函数既可以嵌套定义，也可以嵌套调用。",
      "局部变量与全局变量同名时，全局变量隐藏局部变量，即全局变量起作用，局部变量不起作用。",
      "静态局部变量和静态全局变量的生存期和作用域都是相同的。"
    ],
    answer: 0,
    explain: "递归必须有终止条件（递归出口）；C 函数不能嵌套定义；同名时局部变量隐藏全局变量；静态局部变量作用域限于函数内，静态全局变量作用域限于本文件。"
  },
  {
    id: "c075", number: 75, chapter: 7,
    stem: "阅读下列程序，则运行结果为（ ）。",
    code: `#include "stdio.h"
int fun() {
    static int x = 5;
    x++;
    return x;
}
int main() {
    int i, x;
    for (i = 0; i < 3; i++)
        x = fun();
    printf("%d\\n", x);
    return 0;
}`,
    options: ["5", "6", "7", "8"],
    answer: 3,
    explain: "static 局部变量只初始化一次，生命周期贯穿整个程序。三次调用后 x 依次变为 6、7、8，最后一次返回 8，输出 8。"
  },
  {
    id: "c076", number: 76, chapter: 7,
    stem: "在 C 语言中，函数返回值的类型最终取决于（ ）。",
    options: [
      "函数定义时在函数首部所说明的函数类型",
      "return 语句中表达式值的类型",
      "调用函数时主调函数所传递的实参类型",
      "函数定义时形参的类型"
    ],
    answer: 0,
    explain: "函数返回值的类型由函数定义时首部声明的类型决定，return 表达式的值会转换为该类型。"
  },
  {
    id: "c077", number: 77, chapter: 7,
    stem: "以下关于函数形参和实参的叙述中正确的是（ ）。",
    options: [
      "同名的实参和形参占同一存储单元",
      "形参只是形式上的存在，不占用具体存储单元",
      "函数的形参和实参分别占用不同的存储单元",
      "函数的实参和其对应的形参共占同一存储单元"
    ],
    answer: 2,
    explain: "函数调用时为形参分配独立的存储单元，并把实参的值复制给形参，二者分别占用不同存储单元。"
  },
  {
    id: "c078", number: 78, chapter: 7,
    stem: "有函数 `float fun(float x) { float y; y=3*x-4; return y; }`，其函数返回值的类型是（ ）。",
    options: ["不确定", "float", "void", "int"],
    answer: 1,
    explain: "函数首部声明返回类型为 float，return 的 y 也是 float，因此返回值类型为 float。"
  },

  /* ================= 第 8 章 指针 ================= */
  {
    id: "c079", number: 79, chapter: 8,
    stem: "下列说法错误的是（ ）。",
    options: [
      "char *pStr; scanf(\"%s\", pStr); 这两条语句的作用就是将用户从键盘输入的字符串保存到字符指针变量 pStr 中。",
      "字符串不能用关系运算符 >、<、== 直接比较大小，必须使用 strcmp 函数比较大小。",
      "用双引号括起的一串字符是字符串常量，系统自动为其添加空字符 '\\0' 作为字符串的结束标志。",
      "通过间接寻址运算符引用指针变量指向的变量的值，称为指针的间接引用。"
    ],
    answer: 0,
    explain: "pStr 未初始化，没有指向有效的存储空间，直接用 scanf 写入会导致未定义行为。应先让指针指向足够大的字符数组或动态分配内存。"
  },
  {
    id: "c080", number: 80, chapter: 8,
    stem: "下列说法正确的是（ ）。",
    options: [
      "指针变量使用之前必须初始化，如果你不知道该用什么值对其进行初始化的话，那么就先用 NULL 对其进行初始化。使用未初始化的结果将是无法预知的。",
      "strlen() 计算的是包含 '\\0' 在内的字符串的长度。",
      "指针变量占用的内存单元字节数就是它所指向的变量所占用的内存单元字节数。",
      "strcpy(str2, str1); 是将字符数组 str2 中的字符串复制到字符数组 str1 中。"
    ],
    answer: 0,
    explain: "指针使用前应初始化，未知指向时用 NULL；strlen 不计算 '\\0'；指针大小固定（如 4 或 8 字节），与所指类型无关；strcpy(str2,str1) 是把 str1 复制到 str2。"
  },
  {
    id: "c081", number: 81, chapter: 8,
    stem: "下面能正确进行字符串赋值操作的是（ ）。",
    options: [
      "char s[5]={\"ABCDE\"};",
      "char *s=\"ABCDE\";",
      "char s[5]={'A', 'B', 'C', 'D', 'E'};",
      "char *s; scanf(\"%s\",s);"
    ],
    answer: 1,
    explain: "B 让字符指针 s 指向字符串常量 \"ABCDE\" 的首地址，正确。A 的数组只有 5 个元素，放不下结束符 '\\0'；C 缺少 '\\0'，不是字符串；D 中 s 未初始化。"
  },
  {
    id: "c082", number: 82, chapter: 8,
    stem: "下列对字符串的定义中，错误的是（ ）。",
    options: [
      "char str[7] = \"FORTRAN\";",
      "char str[] = \"FORTRAN\";",
      "char *str = \"FORTRAN\";",
      "char str[] = {'F','O','R','T','R','A','N',0};"
    ],
    answer: 0,
    explain: "\"FORTRAN\" 有 7 个字符，加上结束符 '\\0' 共需 8 个字节，char str[7] 放不下结束符，定义有误。"
  },
  {
    id: "c083", number: 83, chapter: 8,
    stem: "已知 `int *p();` 则 p 是（ ）。",
    options: [
      "指向 int 型的指针变量",
      "一个函数，该函数的返回值是指向 int 型的指针变量",
      "int 型的指针数组",
      "一个指向函数的指针变量，该函数的返回值是 int 型"
    ],
    answer: 1,
    explain: "按运算符优先级，p 先与 () 结合，说明 p 是函数；函数返回类型为 int *，即返回指向 int 的指针。"
  },
  {
    id: "c084", number: 84, chapter: 8,
    stem: "下面函数 Fun 的功能是（ ）。",
    code: `void Fun(char *s1, char *s2) {
    while (*s2++ = *s1++);
}`,
    options: ["串复制", "求串长", "串比较", "串反向"],
    answer: 0,
    explain: "循环把 s1 指向的字符逐个赋给 s2，包括最后的 '\\0'，赋值表达式的值作为循环条件，实现字符串复制。"
  },
  {
    id: "c085", number: 85, chapter: 8,
    stem: "给出以下定义，则正确的叙述是（ ）。",
    code: `char x[] = "abcedfg";
char y[] = {'a', 'b', 'c', 'd', 'e', 'f', 'g'};`,
    options: [
      "数组 x 和数组 y 的长度相同",
      "数组 x 和数组 y 等价",
      "数组 x 的长度大于数组 y 的长度",
      "数组 x 的长度小于数组 y 的长度"
    ],
    answer: 2,
    explain: "用字符串常量初始化时，x 末尾会自动加上 '\\0'，长度为 8；y 用 7 个字符逐个初始化，长度为 7。所以 x 比 y 长。"
  },
  {
    id: "c086", number: 86, chapter: 8,
    stem: "执行以下代码段后，输出的字符串是（ ）。",
    code: `#include <stdio.h>
#include <string.h>
int main() {
    char s1[10], *s2 = "ab\\0cdef";
    strcpy(s1, s2);
    puts(s1);
    ......
    return 0;
}`,
    options: ["ab", "cdef", "ab\\0cdef", "内容不确定"],
    answer: 0,
    explain: "strcpy 遇到 '\\0' 就停止复制，因此 s1 中得到 \"ab\"；puts 输出到 '\\0' 为止，只显示 ab。"
  },
  {
    id: "c087", number: 87, chapter: 8,
    stem: "设有以下定义：`int a[3][3] = {1,2,3,4,5,6,7,8,9}; int (*ptr)[3] = a; int *p = a[0];` 则以下能够正确表示数组元素 a[1][2] 的表达式是（ ）。",
    options: [
      "*(*(p + 5))",
      "*((*ptr + 1) + 2)",
      "*(*(ptr + 1) + 2)",
      "(*ptr + 1) + 2"
    ],
    answer: 2,
    explain: "ptr 是指向含 3 个 int 的一维数组的指针。ptr+1 指向第二行 a[1]，*(ptr+1) 得到第二行首地址，再加 2 并解引用即 a[1][2]。"
  },
  {
    id: "c088", number: 88, chapter: 8,
    stem: "假设有下面定义语句：`float a[10]; float *p=a;` 则 p++ 相当于是加上（ ）个字节。",
    options: ["sizeof(a)", "1 个字节", "sizeof(p)", "sizeof(float)"],
    answer: 3,
    explain: "指针加 1 移动的字节数等于它所指向类型的长度。p 指向 float，所以 p++ 增加 sizeof(float) 个字节（通常为 4）。"
  },
  {
    id: "c089", number: 89, chapter: 8,
    stem: "以下程序运行后的输出结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int a[10] = {1,2,3,4,5,6,7,8,9,10}, *p = &a[3], b;
    b = p[5];
    printf("%d", b);
    return 0;
}`,
    options: ["8", "5", "6", "9"],
    answer: 3,
    explain: "p 指向 a[3]，p[5] 等价于 *(p+5)，即 a[8]=9。"
  },
  {
    id: "c090", number: 90, chapter: 8,
    stem: "有以下程序段，则 `*(p[0]+1)` 所代表的数组元素是（ ）。",
    code: `#include <stdio.h>
int main() {
    int a[3][2] = {1,2,3,4,5,6}, *p[3];
    p[0] = a[1];
    ......
    return 0;
}`,
    options: ["a[0][1]", "a[1][1]", "a[1][0]", "a[1][2]"],
    answer: 1,
    explain: "p[0] 指向 a[1][0]，p[0]+1 指向 a[1][1]，解引用得到 a[1][1]（值为 4）。"
  },
  {
    id: "c091", number: 91, chapter: 8,
    stem: "以下程序运行后的输出结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int a[3][3], *p, i;
    p = &a[0][0];
    for (i = 0; i < 9; i++) {
        p[i] = i + 1;
    }
    printf("%d\\n", a[1][2]);
    return 0;
}`,
    options: ["6", "3", "9", "2"],
    answer: 0,
    explain: "二维数组按行连续存放，p[i] 依次给 9 个元素赋 1~9。a[1][2] 是第 6 个元素，对应下标 5，值为 6。"
  },
  {
    id: "c092", number: 92, chapter: 8,
    stem: "如下程序的执行结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int a[][4] = {1,3,5,7,9,11,13,15,17,19,21,23};
    int (*p)[4], i = 1, j = 2;
    p = a;
    printf("%d\\n", *(*(p + i) + j));
    return 0;
}`,
    options: ["11", "9", "13", "17"],
    answer: 2,
    explain: "p 是指向含 4 个 int 的数组的指针，p+i 指向第 i 行。*(*(p+1)+2) 即 a[1][2]，第二行第三个元素，值为 13。"
  },
  {
    id: "c093", number: 93, chapter: 8,
    stem: "下面给出的选项中，能定义为一个指针数组的语句是（ ）。",
    options: ["int (*ptr)[5];", "int *ptr[5];", "int *(ptr[5]);", "int ptr[5];"],
    answer: 1,
    explain: "[] 的优先级高于 *，int *ptr[5] 表示 ptr 是含 5 个元素的数组，每个元素都是指向 int 的指针。int (*ptr)[5] 才是指向数组的指针。"
  },
  {
    id: "c094", number: 94, chapter: 8,
    stem: "若有定义 `int *p[5];`，则以下叙述中正确的是（ ）。",
    options: [
      "定义了一个名为 *p 的整型数组，该数组含有 5 个 int 类型元素",
      "定义了一个基类型为 int 的指针变量 p，该变量有 5 个指针",
      "定义了一个指针数组 p，该数组含有 5 个元素，每个元素都是基类型为 int 的指针变量",
      "定义了一个可指向一维数组的指针变量 p，所指一维数组应具有 5 个 int 类型元素"
    ],
    answer: 2,
    explain: "int *p[5] 是指针数组：p 有 5 个元素，每个元素都是 int * 类型的指针。"
  },
  {
    id: "c095", number: 95, chapter: 8,
    stem: "设有定义语句 `int x[6]={2,4,6,8,5,7}, *p=x, i;` 要求依次输出 x 数组 6 个元素中的值，不能完成此操作的语句是（ ）。",
    options: [
      "for(i=0;i<6;i++) printf(\"%2d\",(*p)++);",
      "for(i=0;i<6;i++) printf(\"%2d\",*(p++));",
      "for(i=0;i<6;i++) printf(\"%2d\",*(p+i));",
      "for(i=0;i<6;i++) printf(\"%2d\",*p++);"
    ],
    answer: 0,
    explain: "(*p)++ 是把 p 所指向的元素值自增后再输出，会输出 2、3、4、5、6、7，并修改数组内容，不能正确输出原数组元素。"
  },
  {
    id: "c096", number: 96, chapter: 8,
    stem: "若二维数组 a 有 m 行 n 列，则下面能够正确引用元素 a[i][j] 的为（ ）。",
    options: ["*(a+i*n+j)", "*(a+j*n+i)", "*(*(a+i)+j)", "*(*a+i)+j"],
    answer: 2,
    explain: "a+i 指向第 i 行（一个含 n 个元素的一维数组），*(a+i) 是第 i 行首地址，再加 j 并解引用即 a[i][j]。"
  },
  {
    id: "c097", number: 97, chapter: 8,
    stem: "若有以下定义 `int a[5], *p=a;` 则对 a 数组元素的正确引用是（ ）。",
    options: ["*(a+2)", "a+2", "a[5]", "*(p+5)"],
    answer: 0,
    explain: "*(a+2) 等价于 a[2]，是合法元素。a+2 是地址；a[5] 和 *(p+5) 都越界。"
  },

  /* ================= 第 9 章 结构体 ================= */
  {
    id: "c098", number: 98, chapter: 9,
    stem: "设有以下说明语句，则下面的叙述中错误的是（ ）。",
    code: `struct ex {
    int x;
    float y;
    char z;
} example;`,
    options: [
      "ex 为结构体标签",
      "struct 是结构体类型的关键字",
      "x、y、z 都是结构体成员名",
      "example 是结构体类型名"
    ],
    answer: 3,
    explain: "example 是定义结构体类型的同时所定义的结构体变量名，不是类型名；struct ex 才是结构体类型。"
  },
  {
    id: "c099", number: 99, chapter: 9,
    stem: "以下正确的描述是（ ）。",
    options: [
      "不同结构体类型的成员名不能相同。",
      "关键字 typedef 用于定义一种新的数据类型。",
      "枚举类型和结构体、共用体一样，也是一种构造数据类型。",
      "结构体和共用体变量都不能进行比较操作。"
    ],
    answer: 3,
    explain: "C 语言不允许对结构体、共用体变量直接用关系运算符比较。不同结构体的成员可以同名；typedef 是给已有类型起别名；枚举类型不是构造类型。"
  },
  {
    id: "c100", number: 100, chapter: 9,
    stem: "以下选项中不能正确把 cl 定义成结构体变量的是（ ）。",
    options: [
      "struct color cl { int red; int green; int blue; }",
      "typedef struct { int red; int green; int blue; } COLOR; COLOR cl;",
      "struct color { int red; int green; int blue; } cl;",
      "struct { int red; int green; int blue; } cl;"
    ],
    answer: 0,
    explain: "A 把变量名 cl 写在了结构体定义的首部，语法错误。正确写法应为 struct color { ... } cl; 或先定义类型再定义变量。"
  },
  {
    id: "c101", number: 101, chapter: 9,
    stem: "下面说法错误的是（ ）。",
    options: [
      "和整型、实型、字符型一样，枚举类型也是一种基本数据类型。",
      "用结构体变量做函数参数，是将结构体变量的所有成员的内容传给被调函数，因此在被调函数中对结构体内容的修改不影响原结构体变量。",
      "结构体在内存中所占的字节数不仅与所定义的结构体类型有关，还与计算机系统本身有关。",
      "在一个结构体内不能包含另一个不同类型的结构体作为其成员。"
    ],
    answer: 3,
    explain: "结构体的成员可以是另一个结构体变量（只要类型已定义），所以 D 错误。结构体大小与成员类型及对齐方式、系统有关。"
  },
  {
    id: "c102", number: 102, chapter: 9,
    stem: "有以下说明和定义语句，下面各输入语句中错误的是（ ）。",
    code: `#include <stdio.h>
int main() {
    struct student {
        int age;
        char sex;
        char name[8];
    };
    struct student std;
    struct student *p = &std;
    ......
    return 0;
}`,
    options: [
      "scanf(\"%c\",&std[0].sex);",
      "scanf(\"%d\",&(*p).age);",
      "scanf(\"%s\",&std.name);",
      "scanf(\"%c\",&(p->sex));"
    ],
    answer: 0,
    explain: "std 是结构体变量，不是结构体数组，不能使用 std[0]。应写成 &std.sex。"
  },
  {
    id: "c103", number: 103, chapter: 9,
    stem: "设有以下说明语句，则下面叙述中正确的是（ ）。",
    code: `typedef struct {
    int n;
    char ch[8];
} PER;`,
    options: [
      "struct 是结构体类型名",
      "PER 是结构体变量名",
      "typedef struct 是结构体类型",
      "PER 是结构体类型名"
    ],
    answer: 3,
    explain: "typedef 为匿名结构体类型起了一个别名 PER，因此 PER 是结构体类型名，可以用它来定义变量，如 PER p;。"
  },
  {
    id: "c104", number: 104, chapter: 9,
    stem: "以下对结构体变量 stu1 中成员 age 的非法引用是（ ）。",
    code: `struct student {
    int age;
    int num;
} stu1, *p;
p = &stu1;`,
    options: ["p->age", "stu1.age", "student.age", "(*p).age"],
    answer: 2,
    explain: "student 是结构体类型名，不是变量，不能用 student.age 访问成员。应使用结构体变量 stu1.age 或指针 p->age。"
  },
  {
    id: "c105", number: 105, chapter: 9,
    stem: "程序的运行结果是（ ）。",
    code: `#include <stdio.h>
struct cmplx {
    int x;
    int y;
} cnum[2] = {1, 3, 2, 7};
int main() {
    printf("%d\\n", cnum[0].y * cnum[1].x);
    return 0;
}`,
    options: ["1", "6", "3", "0"],
    answer: 1,
    explain: "初始化后 cnum[0]={1,3}，cnum[1]={2,7}。cnum[0].y=3，cnum[1].x=2，乘积为 6。"
  },
  {
    id: "c106", number: 106, chapter: 9,
    stem: "设有以下说明，则错误的叙述是（ ）。",
    code: `union data {
    int i;
    char c;
    double f;
} a;`,
    options: [
      "不能对 a 赋值，但可以对 a 的成员赋值",
      "a 的地址和它的各成员地址都是同一地址",
      "a 所占的内存长度等于成员 f 的长度",
      "a 可以作为函数参数"
    ],
    answer: 3,
    explain: "本题所给答案为 D。共用体所有成员共享同一段内存，首地址相同，所占长度等于最长成员 f 的长度；实际编程中需要传递共用体时，通常传指针或直接传成员。"
  },
  {
    id: "c107", number: 107, chapter: 9,
    stem: "`typedef long class;` 的作用是（ ）。",
    options: [
      "声明了一个新的数据类型标识符",
      "声明了一种新的数据类型",
      "定义了一个长整型变量",
      "定义了一个指向长整型的指针变量"
    ],
    answer: 0,
    explain: "typedef 用于为已有类型起别名，这里为 long 声明了一个新的类型标识符 class，并不是创造新类型，也不是定义变量。"
  },

  /* ================= 第 10 章 文件 ================= */
  {
    id: "c108", number: 108, chapter: 10,
    stem: "若要以“a+”方式打开一个已存在的文件，则以下叙述正确的是（ ）。",
    options: [
      "文件打开时，原有文件内容不被删除，位置指针移动到文件末尾，可做添加和读操作。",
      "文件打开时，原有文件内容不被删除，位置指针移动到文件开头，可做重写和读操作。",
      "文件打开时，原有文件内容被删除，只可做写操作。",
      "以上各种说法都不正确。"
    ],
    answer: 0,
    explain: "a+ 以追加方式打开可读写的文本文件：保留原内容，初始读写位置在文件末尾，可读也可在末尾添加。"
  },
  {
    id: "c109", number: 109, chapter: 10,
    stem: "在 C 语言中，从计算机内存中将数据写入文件中，称为（ ）。",
    options: ["输入", "输出", "修改", "删除"],
    answer: 1,
    explain: "站在程序（内存）的角度，把内存数据写到外部文件称为输出；从文件读入内存称为输入。"
  },
  {
    id: "c110", number: 110, chapter: 10,
    stem: "C 语言中标准输入文件 stdin 是指（ ）。",
    options: ["键盘", "显示器", "鼠标", "硬盘"],
    answer: 0,
    explain: "stdin 是标准输入流，默认对应键盘；stdout 和 stderr 默认对应显示器。"
  },
  {
    id: "c111", number: 111, chapter: 10,
    stem: "若要用 fopen 函数打开一个新的二进制文件，该文件要既能读也能写，则文件方式字符串应该是（ ）。",
    options: ["\"rb+\"", "\"ab+\"", "\"wb+\"", "\"ab\""],
    answer: 2,
    explain: "wb+ 以读写方式打开二进制文件：若文件不存在则创建，存在则清空内容，打开后可读可写。rb+ 要求文件已存在，ab+ 只能追加写，ab 只写。"
  },
  {
    id: "c112", number: 112, chapter: 10,
    stem: "以下叙述中错误的是（ ）。",
    options: [
      "C 语言中的文本文件以 ASCII 码形式存储数据",
      "C 语言中顺序读写方式不适用于二进制文件",
      "C 语言中对二进制文件的访问速度比文本文件快",
      "C 语言中随机读写方式不适用于文本文件"
    ],
    answer: 1,
    explain: "二进制文件同样可以顺序读写，顺序读写方式并非不适用于二进制文件，所以 B 错误。"
  },
  {
    id: "c113", number: 113, chapter: 10,
    stem: "关于文件读写，正确的叙述是（ ）。",
    options: [
      "用 FILE 只能定义指向文本文件的文件指针。",
      "文件一旦按文本方式打开，无论用 fwrite 还是 fprintf 函数写入数字 1，最后生成的都是文本，对应的内容都是字符‘1’。",
      "可把整型数以二进制形式存放到文件中的函数是 fwrite 函数。",
      "C 语言中的文件都是流式文件，只能按顺序读写，不能进行随机读写。"
    ],
    answer: 2,
    explain: "fwrite 以二进制形式把数据块写入文件，可用来存放整型数。FILE 可用于文本或二进制文件；fwrite 写数字 1 得到的是二进制数据而非字符 '1'；文件可以随机读写。"
  },
  {
    id: "c114", number: 114, chapter: 10,
    stem: "下列关于 C 语言数据文件的叙述中正确的是（ ）。",
    options: [
      "文件由记录序列组成，可按数据的存放形式分为二进制文件和文本文件",
      "文件由 ASCII 码字符序列组成，C 语言只能读写文本文件",
      "文件由二进制数据序列组成，C 语言只能读写二进制文件",
      "文件由数据流形式组成，可按数据的存放形式分为二进制文件和文本文件"
    ],
    answer: 3,
    explain: "C 语言把文件看作字符（字节）数据流，按数据的存放形式可分为文本文件（ASCII 文件）和二进制文件。"
  },
  {
    id: "c115", number: 115, chapter: 10,
    stem: "若 fp 已正确定义并指向某个文件，当未遇到该文件结束标志时函数 `feof(fp)` 的值为（ ）。",
    options: ["1", "-1", "0", "一个非 0 值"],
    answer: 2,
    explain: "feof(fp) 在未到达文件末尾时返回 0，遇到文件结束标志后返回非 0 值（通常为 1）。"
  },
  {
    id: "c116", number: 116, chapter: 10,
    stem: "关于文件读写，错误的叙述是（ ）。",
    options: [
      "在程序结束时，应当用 fclose() 函数关闭已打开的文件。",
      "使用 fscanf 函数可以从文本文件按格式读入 int、float 等各种类型的数值（类似从键盘读入信息的 scanf 函数）。",
      "以二进制形式打开的文件，如果使用 fprintf 向文件写入所有数据，其结果是生成的文件还是个文本文件。",
      "文件由 ASCII 码字符序列组成，C 语言只能读写文本文件。"
    ],
    answer: 3,
    explain: "C 语言既能读写文本文件，也能读写二进制文件，D 的说法错误。fprintf 按格式转换为字符输出，即使文件以二进制方式打开，写入内容仍是文本形式。"
  }
];
