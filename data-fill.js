/* 填空题题库：整理自《模拟题-填空题-含答案.pdf》，共 58 题 */
window.QUIZ_FILL = [
  /* ================= 第 1 章 C 语言概述 ================= */
  {
    id: "f001", number: 1, chapter: 1,
    stem: "一条简单 C 语句是以（ ）作为结束符；一条复合语句以（ ）字符作为开始，以 } 字符作为结束。",
    answers: [
      { display: "；", accept: ["；", ";"] },
      { display: "{", accept: ["{", "｛"] }
    ],
    explain: "C 语句以分号 ; 结束；复合语句用一对花括号 { } 把多条语句括起来，作为一个整体。"
  },
  {
    id: "f002", number: 2, chapter: 1,
    stem: "C 语言的源程序必须通过（ ）和（ ）后，才能被计算机执行。",
    answers: [
      { display: "编译", accept: ["编译"] },
      { display: "连接", accept: ["连接", "链接"] }
    ],
    explain: "C 是编译型语言：源程序先经编译生成目标文件，再经连接生成可执行文件。"
  },
  {
    id: "f003", number: 3, chapter: 1,
    stem: "C 语言程序是由（ ）构成的。",
    answers: [{ display: "函数", accept: ["函数"] }],
    explain: "C 程序的基本组成单位是函数，一个程序由一个或多个函数构成，其中必须有 main 函数。"
  },

  /* ================= 第 2 章 数据类型、运算符与表达式 ================= */
  {
    id: "f004", number: 4, chapter: 2,
    stem: "C 程序变量命名的规定：C 语言规定标识符只能由（ ）、数字和下划线三种字符组成，且第一个字符必须为（ ）和下划线。",
    answers: [
      { display: "字母", accept: ["字母", "英文字母", "大小写字母"] },
      { display: "字母", accept: ["字母", "英文字母", "大小写字母"] }
    ],
    explain: "标识符只能由字母、数字、下划线组成，且不能以数字开头，所以第一个字符必须是字母或下划线。"
  },
  {
    id: "f005", number: 5, chapter: 2,
    stem: "若 x=5，y=10，则计算 `y*=++x` 后，x 和 y 的值分别是（ ）和（ ）。",
    answers: [
      { display: "6", accept: ["6"] },
      { display: "60", accept: ["60"] }
    ],
    explain: "++x 先自增：x 变为 6；y*=++x 等价于 y=y*6=10*6=60。"
  },
  {
    id: "f006", number: 6, chapter: 2,
    stem: "若 x=25，则运算完 `y=x--` 表达式后，x 和 y 的值分别是（ ）和（ ）。",
    answers: [
      { display: "24", accept: ["24"] },
      { display: "25", accept: ["25"] }
    ],
    explain: "x-- 是后缀自减：先把 x 的原值 25 赋给 y，然后 x 自减为 24。"
  },
  {
    id: "f007", number: 7, chapter: 2,
    stem: "若 x=10，则表达式 `x<=10?20:30` 的值为（ ）。",
    answers: [{ display: "20", accept: ["20"] }],
    explain: "x<=10 成立，条件运算符取问号后的表达式 20。"
  },
  {
    id: "f008", number: 8, chapter: 2,
    stem: "字符类型关键字为（ ），一般占用（ ）字节内存单元。",
    answers: [
      { display: "char", accept: ["char"] },
      { display: "1", accept: ["1"] }
    ],
    explain: "char 是字符型关键字，在常见编译环境中占 1 个字节。"
  },
  {
    id: "f009", number: 9, chapter: 2,
    stem: "标准库函数（ ）用来读取来自键盘的各种类型的数据。",
    answers: [{ display: "scanf", accept: ["scanf", "scanf()"] }],
    explain: "scanf 是格式化输入函数，可按 %d、%f、%c 等格式从键盘读入不同类型的数据。"
  },
  {
    id: "f010", number: 10, chapter: 2,
    stem: "在 scanf 函数的格式控制串中，转换说明符 %d 表示要输入一个（ ）。",
    answers: [{ display: "十进制整数", accept: ["十进制整数", "十进制数", "十进制整型数"] }],
    explain: "%d 表示读入一个十进制整数；%f 读浮点数，%c 读单个字符，%s 读字符串。"
  },
  {
    id: "f011", number: 11, chapter: 2,
    stem: "以下程序的运行结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int m = 5, n = 10;
    printf("%d,%d\\n", m++, --n);
    return 0;
}`,
    answers: [{ display: "5,9", accept: ["5,9", "5 9"] }],
    explain: "m++ 先输出 5 再自增；--n 先自减为 9 再输出，因此结果是 5,9。"
  },
  {
    id: "f012", number: 12, chapter: 2,
    stem: "设有以下程序，若运行时从键盘输入 `abc<回车>`、`defg<回车>`，则输出结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    char c1, c2, c3, c4, c5, c6;
    scanf("%c%c%c%c", &c1, &c2, &c3, &c4);
    c5 = getchar();
    c6 = getchar();
    putchar(c1);
    putchar(c2);
    printf("%c%c\\n", c5, c6);
    return 0;
}`,
    answers: [{ display: "abde", accept: ["abde"] }],
    explain: "输入 abc<回车>defg<回车>：前 4 个 %c 依次读入 a、b、c 和回车符；c5、c6 再读入 d、e。putchar 输出 a、b，printf 输出 d、e，合起来是 abde。"
  },
  {
    id: "f013", number: 13, chapter: 2,
    stem: "运算符 % 两侧运算量的数据类型必须都是（ ）。",
    answers: [{ display: "整型", accept: ["整型", "整数类型", "整型数", "整数"] }],
    explain: "取余运算符 % 要求两侧操作数都是整型，不能用于 float、double 等浮点类型。"
  },
  {
    id: "f014", number: 14, chapter: 2,
    stem: "在 C 语言的赋值表达式中，赋值号左边必须是（ ）。",
    answers: [{ display: "变量", accept: ["变量", "左值"] }],
    explain: "赋值号左边必须是可修改的左值（如变量），不能是常量或一般表达式。"
  },
  {
    id: "f015", number: 15, chapter: 2,
    stem: "在 C 语言中的实型变量分为两种类型，它们是（ ）和（ ）。",
    answers: [
      { display: "单精度型（float）", accept: ["单精度型（float）", "单精度型(float)", "单精度型", "单精度", "单精度浮点型", "float", "float型"] },
      { display: "双精度型（double）", accept: ["双精度型（double）", "双精度型(double)", "双精度型", "双精度", "双精度浮点型", "double", "double型"] }
    ],
    explain: "实型（浮点型）变量分为单精度 float 和双精度 double 两类，double 精度更高、占用的字节数通常也更多。"
  },
  {
    id: "f016", number: 16, chapter: 2,
    stem: "已知字母 a 的 ASCII 码为十进制数 97，且设 ch 为字符型变量，则表达式 `ch='a'+'8'-'3'` 的值为（ ）。",
    answers: [{ display: "f", accept: ["f", "'f'"] }],
    explain: "'8'-'3'=56-51=5，'a'+5 即 97+5=102，对应字符 'f'。"
  },
  {
    id: "f017", number: 17, chapter: 2,
    stem: "若 a、b 和 c 均是 int 型变量，则执行表达式 `a=(b=4)+(c=2)` 后，a 的值为（ ），b 的值为（ ），c 的值为 2。",
    answers: [
      { display: "6", accept: ["6"] },
      { display: "4", accept: ["4"] }
    ],
    explain: "括号内先赋值：b=4，c=2，再相加得 a=6。"
  },
  {
    id: "f018", number: 18, chapter: 2,
    stem: "若 a 是 int 型变量，则执行表达式 `a=25/3%3` 后 a 的值为（ ）。",
    answers: [{ display: "2", accept: ["2"] }],
    explain: "25/3 是整数除法，结果为 8；8%3 余 2，所以 a=2。"
  },
  {
    id: "f019", number: 19, chapter: 2,
    stem: "若有定义语句：`int b=7; float a=2.5, c=4.7;` 则表达式 `a+(int)(b/3*(int)(a+c)/2)%4` 的值为（ ）。",
    answers: [{ display: "5.500000", accept: ["5.500000", "5.5"] }],
    explain: "a+c=7.2，(int)(a+c)=7；b/3=2（整数除法），2*7=14，14/2=7；7%4=3；a+3=5.5，按 %f 输出为 5.500000。"
  },
  {
    id: "f020", number: 20, chapter: 2,
    stem: "若有定义语句：`char c='\\010';` 则变量 c 中包含的字符个数为（ ）。",
    answers: [{ display: "1", accept: ["1"] }],
    explain: "'\\010' 是用八进制转义序列表示的一个字符（ASCII 码 8，退格符），整体只算一个字符。"
  },
  {
    id: "f021", number: 21, chapter: 2,
    stem: "通过执行 `x=y; y=z; z=x;` 可以交换变量（ ）和变量（ ）的值。",
    answers: [
      { display: "y", accept: ["y"] },
      { display: "z", accept: ["z"] }
    ],
    explain: "x 先保存 y 的原值，y 再取得 z 的值，最后 z 取得 x 中保存的 y 的原值，因此交换的是 y 和 z。"
  },

  /* ================= 第 4 章 选择结构 ================= */
  {
    id: "f022", number: 22, chapter: 4,
    stem: "假定 x 的值已知，则 `x&&!x` 和 `x||!x` 的值分别是（ ）和（ ）。",
    answers: [
      { display: "0", accept: ["0"] },
      { display: "1", accept: ["1"] }
    ],
    explain: "x 与 !x 必然一真一假：相与 && 的结果为 0，相或 || 的结果为 1。"
  },
  {
    id: "f023", number: 23, chapter: 4,
    stem: "以下程序运行时从键盘输入数据 `3<回车>`、`5<回车>`，则输出结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    int x, y, t;
    scanf("%d%d", &x, &y);
    if (x < y) {
        t = x;
        x = y;
        y = t;
    }
    printf("%d%d\\n", x, y);
    return 0;
}`,
    answers: [{ display: "53", accept: ["53", "5 3"] }],
    explain: "读入 x=3、y=5，x<y 成立，交换后 x=5、y=3，按 \"%d%d\" 连续输出 53。"
  },
  {
    id: "f024", number: 24, chapter: 4,
    stem: "如果执行 `if(x>3) printf(\"A\"); else printf(\"B\");` 后屏幕上显示的是 B，说明 x>3 的值是（ ）。（填“真”或“假”）",
    answers: [{ display: "假", accept: ["假", "0", "false"] }],
    explain: "输出 B 说明执行了 else 分支，即条件 x>3 不成立，值为假。"
  },
  {
    id: "f025", number: 25, chapter: 4,
    stem: "从 3 个数中挑选出最大的至少需要进行（ ）次比较，从 n 个数中挑选出最大的至少需要（ ）次比较。",
    answers: [
      { display: "2", accept: ["2"] },
      { display: "n-1", accept: ["n-1"] }
    ],
    explain: "先比较两个数，再把较大者与第三个数比较，共 2 次；推广到 n 个数，需要两两淘汰 n-1 个数，至少 n-1 次比较。"
  },
  {
    id: "f026", number: 26, chapter: 4,
    stem: "设 a、b、c 均为 int 类型变量，请用 C 语言的表达式描述“a 或 b 中有一个大于 c”：（ ）。",
    answers: [{ display: "a>c||b>c", accept: ["a>c||b>c", "b>c||a>c"] }],
    explain: "“a 大于 c 或者 b 大于 c”用逻辑或 || 连接两个关系表达式，即 a>c||b>c。"
  },

  /* ================= 第 5 章 循环结构 ================= */
  {
    id: "f027", number: 27, chapter: 5,
    stem: "当运行以下程序时，从键盘键入 `right?<CR>`（<CR> 代表回车），则下面程序的运行结果是（ ）。",
    code: `#include <stdio.h>
int main() {
    char c;
    while ((c = getchar()) != '?')
        putchar(++c);
    return 0;
}`,
    answers: [{ display: "sjhiu", accept: ["sjhiu"] }],
    explain: "循环逐个读入字符，遇到 '?' 停止；putchar(++c) 输出每个字符的下一个字母：r→s、i→j、g→h、h→i、t→u，即 sjhiu。"
  },
  {
    id: "f028", number: 28, chapter: 5,
    stem: "下面程序段的运行结果是 a=（ ）。",
    code: `int i = 1, a = 0, s = 1;
do {
    a = a + s * i;
    s = -s;
    i++;
} while (i <= 10);
printf("a=%d", a);`,
    answers: [{ display: "-5", accept: ["-5", "a=-5"] }],
    explain: "s 在 1 和 -1 之间交替，a 累加 1-2+3-4+…+9-10，共 5 对 (1-2)，结果为 -5。"
  },
  {
    id: "f029", number: 29, chapter: 5,
    stem: "下面的程序的运行结果是 s=（ ）。",
    code: `#include <stdio.h>
int main() {
    int a, s, n, count;
    a = 2; s = 0; n = 1; count = 1;
    while (count <= 3) {
        n = n * a;
        s = s + n;
        ++count;
    }
    printf("s=%d", s);
    return 0;
}`,
    answers: [{ display: "14", accept: ["14", "s=14"] }],
    explain: "循环 3 次，n 依次变为 2、4、8，s=0+2+4+8=14。"
  },
  {
    id: "f030", number: 30, chapter: 5,
    stem: "下面程序段的运行结果是（ ）。",
    code: `a = 1;
for (i = -1; i < 1; i++) {
    a++;
    printf("%d", a);
}
printf("%d", i);`,
    answers: [{ display: "231", accept: ["231"] }],
    explain: "i=-1 时 a 变为 2 并输出 2；i=0 时 a 变为 3 并输出 3；i 自增为 1 后退出循环，最后输出 i=1，合起来是 231。"
  },

  /* ================= 第 6 章 数组 ================= */
  {
    id: "f031", number: 31, chapter: 6,
    stem: "C 语言中的数组必须先（ ），然后使用。",
    answers: [{ display: "定义", accept: ["定义", "声明"] }],
    explain: "数组必须先定义（声明）类型、名称和长度，之后才能使用。"
  },
  {
    id: "f032", number: 32, chapter: 6,
    stem: "数组在内存中占用一段连续的存储空间，它的首地址由（ ）表示。",
    answers: [{ display: "数组名", accept: ["数组名"] }],
    explain: "数组名代表数组首元素的地址，即数组的首地址。"
  },
  {
    id: "f033", number: 33, chapter: 6,
    stem: "C 语言中的字符数组中的一个元素存放（ ）个字符。",
    answers: [{ display: "1", accept: ["1"] }],
    explain: "字符数组的每个元素是一个 char，存放 1 个字符。"
  },
  {
    id: "f034", number: 34, chapter: 6,
    stem: "定义一个整型数组 `a[10]`，则下标最大的数组元素为（ ）。",
    answers: [{ display: "a[9]", accept: ["a[9]"] }],
    explain: "数组下标从 0 开始，a[10] 的合法下标为 0~9，最大下标对应 a[9]。"
  },
  {
    id: "f035", number: 35, chapter: 6,
    stem: "若有定义 `double x[3][5];` 则 x 数组中列下标的上限为（ ）。",
    answers: [{ display: "4", accept: ["4"] }],
    explain: "第二维长度为 5，列下标范围是 0~4，上限为 4。"
  },
  {
    id: "f036", number: 36, chapter: 6,
    stem: "已知数组定义为 `double array[50];` 最大下标是（ ），每个元素的类型是（ ）。",
    answers: [
      { display: "49", accept: ["49"] },
      { display: "double", accept: ["double", "双精度型", "双精度浮点型", "实型"] }
    ],
    explain: "长度为 50 的数组下标为 0~49，最大下标 49；每个元素都是 double 类型。"
  },
  {
    id: "f037", number: 37, chapter: 6,
    stem: "二维数组名为 `d[m][n]`，最大行下标为（ ），最大列下标为（ ）。",
    answers: [
      { display: "m-1", accept: ["m-1"] },
      { display: "n-1", accept: ["n-1"] }
    ],
    explain: "行下标范围 0~m-1，列下标范围 0~n-1，所以最大行下标 m-1，最大列下标 n-1。"
  },
  {
    id: "f038", number: 38, chapter: 6,
    stem: "二维数组定义时，可以省略行下标，但必须指定（ ）。",
    answers: [{ display: "列下标", accept: ["列下标", "列数", "第二维长度", "第二维", "列的长度"] }],
    explain: "二维数组按行存放，编译器需要知道每行有多少列才能确定行数，所以第二维（列下标/列数）不能省略。"
  },
  {
    id: "f039", number: 39, chapter: 6,
    stem: "在 C 语言中，判断字符串是否结束的标记是（ ）。",
    answers: [{ display: "'\\0'", accept: ["'\\0'", "\\0", "空字符", "'\\0'字符"] }],
    explain: "字符串以空字符 '\\0'（ASCII 码为 0）作为结束标记，strlen、strcpy、printf(\"%s\") 等都依靠它判断字符串结尾。"
  },
  {
    id: "f040", number: 40, chapter: 6,
    stem: "已知数组 d 定义为 `double d[4][12];`，总共有（ ）个元素。",
    answers: [{ display: "48", accept: ["48"] }],
    explain: "元素个数 = 行数 × 列数 = 4 × 12 = 48。"
  },
  {
    id: "f041", number: 41, chapter: 6,
    stem: "执行下列语句后，数组 str2 中的字符串是（ ）。",
    code: `char str1[] = "ABCDE", str2[] = "UVWXYZ";
for (j = 0; str2[j] = str1[j]; j++);`,
    answers: [{ display: "\"ABCDE\"", accept: ["\"ABCDE\"", "ABCDE"] }],
    explain: "循环把 str1[j] 逐个赋给 str2[j]，包括结尾的 '\\0'；赋值表达式的值作为条件，复制到 '\\0' 时循环结束，str2 变为 \"ABCDE\"。"
  },
  {
    id: "f042", number: 42, chapter: 6,
    stem: "已知 s1、s2、s3 是 3 个有足够元素个数的字符串变量，其值分别为 \"aaa\"、\"bbb\"、\"ccc\"，执行语句 `strcat(s1,strcat(s2,s3));` 后，s1、s2 的值分别是（ ）、（ ）。",
    answers: [
      { display: "\"aaabbbccc\"", accept: ["\"aaabbbccc\"", "aaabbbccc"] },
      { display: "\"bbbccc\"", accept: ["\"bbbccc\"", "bbbccc"] }
    ],
    explain: "先执行内层 strcat(s2,s3)，s2 变为 \"bbbccc\" 并返回 s2；再执行 strcat(s1,s2)，s1 变为 \"aaabbbccc\"，s2 保持 \"bbbccc\"。"
  },

  /* ================= 第 7 章 函数 ================= */
  {
    id: "f043", number: 43, chapter: 7,
    stem: "如果需要从被调用函数返回一个函数值，被调用函数必须包含（ ）语句。",
    answers: [{ display: "return", accept: ["return", "return语句", "return;"] }],
    explain: "函数通过 return 语句把结果返回给调用者；void 函数也可以使用 return; 提前结束。"
  },
  {
    id: "f044", number: 44, chapter: 7,
    stem: "形式参数也是（ ）变量。",
    answers: [{ display: "局部", accept: ["局部", "局部变量"] }],
    explain: "形参只在所属函数被调用时分配存储空间，调用结束即释放，作用域限于函数内部，属于局部变量。"
  },
  {
    id: "f045", number: 45, chapter: 7,
    stem: "如果被调用函数的实参列表包含多个实参，则各参数间用（ ）隔开。（使用汉字填）",
    answers: [{ display: "逗号", accept: ["逗号"] }],
    explain: "多个实参之间用逗号分隔，例如 fun(a, b, c)。"
  },
  {
    id: "f046", number: 46, chapter: 7,
    stem: "C 程序的执行从（ ）函数开始，调用其他函数后流程返回该函数，并在该函数中结束整个程序的运行。",
    answers: [{ display: "main", accept: ["main", "main函数"] }],
    explain: "main 函数是 C 程序的唯一入口，程序从 main 开始执行，也在 main 中结束。"
  },
  {
    id: "f047", number: 47, chapter: 7,
    stem: "如果一函数直接或间接地调用自身，这样的调用称为（ ）。",
    answers: [{ display: "递归", accept: ["递归", "递归调用"] }],
    explain: "函数直接或间接调用自身称为递归调用，使用时必须有终止条件（递归出口）。"
  },
  {
    id: "f048", number: 48, chapter: 7,
    stem: "下面程序的正确运行结果是（ ）。",
    code: `int fun(int n) {
    int s;
    if ((n == 1) || (n == 2)) s = 2;
    else s = n + fun(n - 1);
    return s;
}
int main() {
    int x;
    x = fun(4);
    printf("%d\\n", x);
    return 0;
}`,
    answers: [{ display: "9", accept: ["9"] }],
    explain: "fun(1)=2，fun(2)=2，fun(3)=3+fun(2)=5，fun(4)=4+fun(3)=9。"
  },
  {
    id: "f049", number: 49, chapter: 7,
    stem: "函数分为（ ）和（ ）两种。",
    answers: [
      { display: "库函数", accept: ["库函数", "标准库函数", "系统函数"] },
      { display: "用户自定义函数", accept: ["用户自定义函数", "自定义函数"] }
    ],
    explain: "按来源，C 函数分为库函数（如 printf、scanf）和用户自定义函数两类。"
  },
  {
    id: "f050", number: 50, chapter: 7,
    stem: "在函数外部定义的变量称为（ ）变量，在函数内部定义的变量称为（ ）变量。",
    answers: [
      { display: "全局", accept: ["全局", "全局变量", "外部"] },
      { display: "局部", accept: ["局部", "局部变量", "自动"] }
    ],
    explain: "在函数外部定义的变量是全局变量，在函数内部（或复合语句内）定义的变量是局部变量。"
  },

  /* ================= 第 8 章 指针 ================= */
  {
    id: "f051", number: 51, chapter: 8,
    stem: "对数组元素的引用方法有下标法和（ ）两种。",
    answers: [{ display: "指针法", accept: ["指针法", "指针"] }],
    explain: "数组元素既可以用下标法 a[i] 访问，也可以用指针法 *(p+i) 或 *(a+i) 访问。"
  },
  {
    id: "f052", number: 52, chapter: 8,
    stem: "要使指针变量与变量之间建立联系，可以用运算符（ ）来定义一个指针变量。",
    answers: [{ display: "*", accept: ["*", "＊", "指针运算符*"] }],
    explain: "定义指针变量时在类型后、变量名前加 *，如 int *p; 表示 p 是指向 int 的指针变量。"
  },
  {
    id: "f053", number: 53, chapter: 8,
    stem: "已知 `int a[5], *p=a;` 则 p 指向数组元素 a[0]，那么 p+1 指向（ ）。",
    answers: [{ display: "a[1]", accept: ["a[1]", "&a[1]"] }],
    explain: "p 指向 a[0]，指针加 1 指向下一个同类型元素，即 a[1]。"
  },
  {
    id: "f054", number: 54, chapter: 8,
    stem: "设有如下定义：`int a[5]={0,1,2,3,4}, *p1=&a[1], *p2=&a[4];` 则 `p2-p1` 的值为（ ）。",
    answers: [{ display: "3", accept: ["3"] }],
    explain: "同一数组中两个指针相减，结果是以元素个数计的距离：(4-1)=3。"
  },

  /* ================= 第 9 章 结构体与共用体 ================= */
  {
    id: "f055", number: 55, chapter: 9,
    stem: "声明结构体类型的关键字是（ ）。",
    answers: [{ display: "struct", accept: ["struct"] }],
    explain: "struct 用于声明结构体类型，例如 struct Student { ... };。"
  },
  {
    id: "f056", number: 56, chapter: 9,
    stem: "下面程序的正确输出结果为（ ）。",
    code: `#include <stdio.h>
struct person {
    int num;
    float score;
};
int main() {
    struct person per, *p;
    per.num = 1;
    per.score = 2.5;
    p = &per;
    printf("%d,%f", p->num, p->score);
    return 0;
}`,
    answers: [{ display: "1,2.500000", accept: ["1,2.500000", "1,2.5"] }],
    explain: "p 指向 per，p->num 为 1；%f 输出 float 时默认保留 6 位小数，2.5 输出为 2.500000，结果为 1,2.500000。"
  },

  /* ================= 第 10 章 文件 ================= */
  {
    id: "f057", number: 57, chapter: 10,
    stem: "fopen() 函数有两个形式参数，一个表示（ ），另一个表示（ ）。",
    answers: [
      { display: "文件名", accept: ["文件名", "文件名称", "文件的名字"] },
      { display: "使用文件的方式", accept: ["使用文件的方式", "打开方式", "文件打开方式", "使用方式", "操作方式", "文件使用方式"] }
    ],
    explain: "fopen(文件名, 打开方式) 的两个参数分别是要打开的文件名和文件使用方式（如 \"r\"、\"w\"、\"a+\" 等）。"
  },
  {
    id: "f058", number: 58, chapter: 10,
    stem: "feof(fp) 函数用来判断文件是否结束，如果遇到文件结束，函数值为（ ），否则为（ ）。",
    answers: [
      { display: "1", accept: ["1", "非0", "非零", "真"] },
      { display: "0", accept: ["0", "假"] }
    ],
    explain: "feof(fp) 遇到文件结束标志时返回非 0 值（通常为 1），未结束则返回 0。"
  }
];
