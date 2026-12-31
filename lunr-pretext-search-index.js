var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": "  "
},
{
  "id": "sec-1-1-Propositions",
  "level": "1",
  "url": "sec-1-1-Propositions.html",
  "type": "Section",
  "number": "1.1",
  "title": "Propositions",
  "body": " Propositions  Mathematics and logic deal with statements that are either true or false.    A mathematical statement or proposition is a statement that can be proven to be true or false.    We start with some examples.    Consider the following statements:    .    An integer is divisible by two if and only if its last digit is or .     .     .     .   These are mathematical statements as each of them is either true or false. The first and the second statements above are true and the last two are false.      We give now some examples which are not propositions.   Lebron James is a better basketball player than Michael Jordan.    Messi is better than CR7.    Taylor Swift is the greatest singer of all times.   All the sentences above are opinions and cannot be proven using logic to be true or false.  Consider the following statements.   Lebron James has scored more points in his NBA regular career than Michael Jordan.    As of 2026, Michael Jordan has won more NBA titles than Lebron James.    As of 2026, CR7 has scored more goals than Messi.    Messi has won more World Cups than CR7.     The first statement above is true as Lebron James has scored points in his NBA regular seasons career while Michael Jordan has scored points.  The second statement is also true as Michael Jordan has won six NBA titles while Lebron James has won four such titles.  For the third statement, at the time of writing this book, CR7 has scored goals while Messi has scored goals. Hence, the third statement is also true.  The fourth statement is also true because Messi has won one World Cup in 2022 while CR7 has won none.    Statements are usually represented by letters, for example, , etc and the truth value true is represented by and false is represented by . Similar to common language where we can form complex sentences, in the logical statement, we can also form a compound statement by logical operators.   We use truth tables to describe the relationships between the truth values of propositions. The simplest truth tables are below.         T    F     and           T  T    T  F    F  T    F  F       The negation of a proposition , denoted by or not , is true when is false, and is false when is true.      The negation of the proposition ``4 is an even number'' is ``4 is not an even number'' or ''it is not the case that 4 is an even number''.  The negation of the proposition ``this car is blue'' is be the proposition ``this car is not blue''.    The following truth table summarizes the truth values for the negation.           T  F    F  T       Let and be two propositions. The proposition and , also denoted by , is true precisely when both and are true.      The proposition ``Delaware is the second smallest state in the United States and Dover is its capital'' is true as each of the statements ``Delaware is the second smallest state in the United States'' and ``Dover is its capital'' is true.  The proposition `` and '' is false because the proposition `` '' is false .    The truth table below summarizes the truth values for with all possible truth values of and .             T  T  T    T  F  F    F  T  F    F  F  F     In conclusion, the statement is true if both and are true and false if at least one of the statements or is false.    Let be the statement \\em Alice has 2 erasers and be the statement \\em Alice has 4 pencils. The compound statement is \\em Alice has 2 erasers and 4 pencils.         Disjunction (OR)  When two statements are related by a disjunction, we denote it by and read as `` or ''. In this context, the ''or'' statement can sound a bit different from the ''or'' that we use in the daily life. If you are asked to choose a slice of cake or a scoop of ice cream, usually it means you can only pick one of them, but not both. However, in disjunction, choosing both is still considered true.    Let be the statement ``Alice gets 2 erasers' and be the statement ``Alice gets 4 pencils'', the compound statement formed by disjunction will be ``Alice gets 2 erasers or 4 pencils.'' If the reality is Alice gets either 2 erasers or 4 pencils, then the compound statement is true. The statement is only false if Alice doesn't get 2 erasers and 4 pencils.    The following truth table summarizes the truth values for the disjunction with all possible truth values of and .             T  T  T    T  F  T    F  T  T    F  F  F     In conclusion, a disjunction statement is true if is true or is true or both and are true. It is false when both and are false. Furthermore, the type of ''or'' that we used in daily life is called an ''exclusive or'' in logic, where the statement is true only when one of them is true but not both.    The compound statement `` or '' is true while the statement `` is an odd number or is divisible by 3'' is a false statement.       Implication\/conditional proposition  Can be read as: implies , if then , is necessary for , and is sufficient for . We can also say: is the hypothesis and is the conclusion.  Let : ''The husband gets bonus'' and : ''He buys a gift for his wife''. Then the implication is read as ''if the husband gets bonus, then he buys a gift for his wife''. Imagine if a person promises to get his wife a gift when he gets bonus, this promise is only broken if he gets bonus but not buying any gift. Otherwise, it is OK.  The following truth table summarizes the truth values for the implication with all possible truth values of and .             T  T  T    T  F  F    F  T  T    F  F  T      Converse Given an implication , we can consider its converse which is .  The following table compares the truth values of an implication and its converse.               T  T  T  T    T  F  F  T    F  T  T  F    F  F  T  T     An implication and its converse do not share the exact same truth value. This is a very important thing to note that whenever an implication is true, it does not directly imply that its converse is true. In the context of Mathematics, sometimes when a result is proven as an implication, mathematician will determine whether its converse is also true.    Let be a real number. Consider the statement: If then . This is a true statement since the square of a positive real number is a real number. However, its converse, which is if then is not true. Take for example, then the value of but .    In the situation where an implication and its converse are true, usually the result is presented as a double implication, which will be elaborated later in this section.  Besides the converse, we also consider the contrapositive of an implication.   Contrapositive If the implication is given by then its contrapositive is given by the implication .  The following table compares the truth values of an implication and its contrapositive.                   T  T  F  F  T  T    T  F  F  T  F  F    F  T  T  F  T  T    F  F  T  T  T  T     Since these two compound statements share the same truth value, we can say that they are equivalent. This fact will be useful in the next chapter when we are writing proof. Example: If I get a C- then I pass this course. This is equivalent as saying, ``if I do not pass this course, then I do not get a C-''.     Double implication  ( if and only if ) It means AND                         T  T  T  T  T    T  F  F  T  F    F  T  T  F  F    F  F  T  T  T      Conclusion: The double implication is true if both and have the same truth value and it is false if and have different truth values.   Example:    ``An integer is an even number if and only if is evenly divisible by 2,'' is a true statement.    ``A two digits number is even if and only if it ends with ,'' is a false statement.        "
},
{
  "id": "sec-1-1-Propositions-3",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-3",
  "type": "Definition",
  "number": "1.1.1",
  "title": "",
  "body": "  A mathematical statement or proposition is a statement that can be proven to be true or false.   "
},
{
  "id": "exa-logic1",
  "level": "2",
  "url": "sec-1-1-Propositions.html#exa-logic1",
  "type": "Example",
  "number": "1.1.2",
  "title": "",
  "body": "  Consider the following statements:    .    An integer is divisible by two if and only if its last digit is or .     .     .     .   These are mathematical statements as each of them is either true or false. The first and the second statements above are true and the last two are false.   "
},
{
  "id": "sec-1-1-Propositions-6",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-6",
  "type": "Example",
  "number": "1.1.3",
  "title": "",
  "body": "  We give now some examples which are not propositions.   Lebron James is a better basketball player than Michael Jordan.    Messi is better than CR7.    Taylor Swift is the greatest singer of all times.   All the sentences above are opinions and cannot be proven using logic to be true or false.  Consider the following statements.   Lebron James has scored more points in his NBA regular career than Michael Jordan.    As of 2026, Michael Jordan has won more NBA titles than Lebron James.    As of 2026, CR7 has scored more goals than Messi.    Messi has won more World Cups than CR7.     The first statement above is true as Lebron James has scored points in his NBA regular seasons career while Michael Jordan has scored points.  The second statement is also true as Michael Jordan has won six NBA titles while Lebron James has won four such titles.  For the third statement, at the time of writing this book, CR7 has scored goals while Messi has scored goals. Hence, the third statement is also true.  The fourth statement is also true because Messi has won one World Cup in 2022 while CR7 has won none.   "
},
{
  "id": "def-negation",
  "level": "2",
  "url": "sec-1-1-Propositions.html#def-negation",
  "type": "Definition",
  "number": "1.1.4",
  "title": "",
  "body": "  The negation of a proposition , denoted by or not , is true when is false, and is false when is true.   "
},
{
  "id": "sec-1-1-Propositions-13",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-13",
  "type": "Example",
  "number": "1.1.5",
  "title": "",
  "body": "  The negation of the proposition ``4 is an even number'' is ``4 is not an even number'' or ''it is not the case that 4 is an even number''.  The negation of the proposition ``this car is blue'' is be the proposition ``this car is not blue''.   "
},
{
  "id": "sec-1-1-Propositions-16",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-16",
  "type": "Definition",
  "number": "1.1.6",
  "title": "",
  "body": "  Let and be two propositions. The proposition and , also denoted by , is true precisely when both and are true.   "
},
{
  "id": "sec-1-1-Propositions-17",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-17",
  "type": "Example",
  "number": "1.1.7",
  "title": "",
  "body": "  The proposition ``Delaware is the second smallest state in the United States and Dover is its capital'' is true as each of the statements ``Delaware is the second smallest state in the United States'' and ``Dover is its capital'' is true.  The proposition `` and '' is false because the proposition `` '' is false .   "
},
{
  "id": "sec-1-1-Propositions-21",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-21",
  "type": "Example",
  "number": "1.1.8",
  "title": "",
  "body": "  Let be the statement \\em Alice has 2 erasers and be the statement \\em Alice has 4 pencils. The compound statement is \\em Alice has 2 erasers and 4 pencils.    "
},
{
  "id": "sec-1-1-Propositions-22-1-1-2",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-22-1-1-2",
  "type": "Example",
  "number": "1.1.9",
  "title": "",
  "body": "  Let be the statement ``Alice gets 2 erasers' and be the statement ``Alice gets 4 pencils'', the compound statement formed by disjunction will be ``Alice gets 2 erasers or 4 pencils.'' If the reality is Alice gets either 2 erasers or 4 pencils, then the compound statement is true. The statement is only false if Alice doesn't get 2 erasers and 4 pencils.   "
},
{
  "id": "sec-1-1-Propositions-22-1-1-6",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-22-1-1-6",
  "type": "Example",
  "number": "1.1.10",
  "title": "",
  "body": "  The compound statement `` or '' is true while the statement `` is an odd number or is divisible by 3'' is a false statement.   "
},
{
  "id": "sec-1-1-Propositions-22-1-2-9",
  "level": "2",
  "url": "sec-1-1-Propositions.html#sec-1-1-Propositions-22-1-2-9",
  "type": "Example",
  "number": "1.1.11",
  "title": "",
  "body": "  Let be a real number. Consider the statement: If then . This is a true statement since the square of a positive real number is a real number. However, its converse, which is if then is not true. Take for example, then the value of but .   "
},
{
  "id": "sec-1-2-CompoundStatements",
  "level": "1",
  "url": "sec-1-2-CompoundStatements.html",
  "type": "Section",
  "number": "1.2",
  "title": "Compound Statements",
  "body": " Compound Statements  Text of section.  "
},
{
  "id": "sec-2-1-Quantifiers",
  "level": "1",
  "url": "sec-2-1-Quantifiers.html",
  "type": "Section",
  "number": "2.1",
  "title": "Quantifiers",
  "body": " Quantifiers  Text of section.  "
},
{
  "id": "sec-2-2-ProofMethods",
  "level": "1",
  "url": "sec-2-2-ProofMethods.html",
  "type": "Section",
  "number": "2.2",
  "title": "Proof Methods",
  "body": " Proof Methods  Text of section.  "
},
{
  "id": "sec-2-3-ElementaryProof",
  "level": "1",
  "url": "sec-2-3-ElementaryProof.html",
  "type": "Section",
  "number": "2.3",
  "title": "Elementary Proof Techniques",
  "body": " Elementary Proof Techniques  Text of section.  "
},
{
  "id": "sec-2-4-ProvingQuantifiedStat",
  "level": "1",
  "url": "sec-2-4-ProvingQuantifiedStat.html",
  "type": "Section",
  "number": "2.4",
  "title": "Proving Quantified Statements",
  "body": " Proving Quantified Statements  Text of section.  "
},
{
  "id": "sec-3-1-SetsTerminology",
  "level": "1",
  "url": "sec-3-1-SetsTerminology.html",
  "type": "Section",
  "number": "3.1",
  "title": "Sets and Related Terminology",
  "body": " Sets and Related Terminology  Text of section.  "
},
{
  "id": "sec-3-2-Subsets-PowerSets",
  "level": "1",
  "url": "sec-3-2-Subsets-PowerSets.html",
  "type": "Section",
  "number": "3.2",
  "title": "Subsets and the Powerset",
  "body": " Subsets and the Powerset  Text of section.  "
},
{
  "id": "sec-3-3-CartesianProduct",
  "level": "1",
  "url": "sec-3-3-CartesianProduct.html",
  "type": "Section",
  "number": "3.3",
  "title": "The Cartesian Product",
  "body": " The Cartesian Product  Text of section.  "
},
{
  "id": "sec-3-4-SetOperations",
  "level": "1",
  "url": "sec-3-4-SetOperations.html",
  "type": "Section",
  "number": "3.4",
  "title": "Set Operations",
  "body": " Set Operations  Text of section.  "
},
{
  "id": "sec-4-1-BinaryRelations",
  "level": "1",
  "url": "sec-4-1-BinaryRelations.html",
  "type": "Section",
  "number": "4.1",
  "title": "Binary Relations",
  "body": " Binary Relations  Text of section.  "
},
{
  "id": "sec-4-2-PropertiesOfRelations",
  "level": "1",
  "url": "sec-4-2-PropertiesOfRelations.html",
  "type": "Section",
  "number": "4.2",
  "title": "Properties of Relations",
  "body": " Properties of Relations  Text of section.  "
},
{
  "id": "sec-4-3-EquivRelations",
  "level": "1",
  "url": "sec-4-3-EquivRelations.html",
  "type": "Section",
  "number": "4.3",
  "title": "Equivalence Relations",
  "body": " Equivalence Relations  Text of section.  "
},
{
  "id": "sec-5-1-BasicNotions",
  "level": "1",
  "url": "sec-5-1-BasicNotions.html",
  "type": "Section",
  "number": "5.1",
  "title": "Basic Notions",
  "body": " Basic Notions  The notion of function is one of the fundamental concepts of mathematics. Functions appear in calculus classes in the form of relations between two variables and such as    (linear functions),     (quadratic functions),     (trigonometric functions),     (exponential functions) and (logarithm functions),   and so on.    Let and be two non-empty sets. A function from to is a correspondence that associates to each element a unique element of . The set is called the domain of and the set is called the codomain of .    To avoid unnecessary repetition, when dealing with a function , the underlying assumption will be that and are non-empty sets.    In calculus, the domain and the codomain of functions were often not explicitly stated and were understood to be both the set of real number .    It is worth emphasizing that a function consists of three things:   the domain ,    the codomain ,    the rule\/formula that associates to each element a unique element .       Let and be two functions. We say that the functions and are equal or the same if    ,     ,    for any .         Define , where and , where   The functions and are equal because   their domains are the same ,    their codomains are identical , and     for any .         Define the following functions   Any two of these functions are different:    because the codomains are different (the codomain of is which is different from , the codomain of ).     because the domains are different (the domain of is which is not the same as , the domain of ).     because either the domains are different or the codomains are not the same.         Consider the following functions: The functions , and are not the same because    and have different codomains,     and have different domains,     and have different domains (and codomains).         Let be a function from to . The graph of the function is the set of ordered pairs     "
},
{
  "id": "def-func",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#def-func",
  "type": "Definition",
  "number": "5.1.1",
  "title": "",
  "body": "  Let and be two non-empty sets. A function from to is a correspondence that associates to each element a unique element of . The set is called the domain of and the set is called the codomain of .   "
},
{
  "id": "sec-5-1-BasicNotions-5",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#sec-5-1-BasicNotions-5",
  "type": "Example",
  "number": "5.1.2",
  "title": "",
  "body": "  In calculus, the domain and the codomain of functions were often not explicitly stated and were understood to be both the set of real number .   "
},
{
  "id": "sec-5-1-BasicNotions-7",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#sec-5-1-BasicNotions-7",
  "type": "Definition",
  "number": "5.1.3",
  "title": "",
  "body": "  Let and be two functions. We say that the functions and are equal or the same if    ,     ,    for any .      "
},
{
  "id": "exa-function1to5_2n",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#exa-function1to5_2n",
  "type": "Example",
  "number": "5.1.4",
  "title": "",
  "body": "  Define , where and , where   The functions and are equal because   their domains are the same ,    their codomains are identical , and     for any .      "
},
{
  "id": "sec-5-1-BasicNotions-9",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#sec-5-1-BasicNotions-9",
  "type": "Example",
  "number": "5.1.5",
  "title": "",
  "body": "  Define the following functions   Any two of these functions are different:    because the codomains are different (the codomain of is which is different from , the codomain of ).     because the domains are different (the domain of is which is not the same as , the domain of ).     because either the domains are different or the codomains are not the same.      "
},
{
  "id": "exa-function_x2",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#exa-function_x2",
  "type": "Example",
  "number": "5.1.6",
  "title": "",
  "body": "  Consider the following functions: The functions , and are not the same because    and have different codomains,     and have different domains,     and have different domains (and codomains).      "
},
{
  "id": "def-graph_function",
  "level": "2",
  "url": "sec-5-1-BasicNotions.html#def-graph_function",
  "type": "Definition",
  "number": "5.1.7",
  "title": "",
  "body": "  Let be a function from to . The graph of the function is the set of ordered pairs    "
},
{
  "id": "sec-5-2-Injective",
  "level": "1",
  "url": "sec-5-2-Injective.html",
  "type": "Section",
  "number": "5.2",
  "title": "Injective or One-to-One Functions",
  "body": " Injective or One-to-One Functions  Text of section.  "
},
{
  "id": "sec-5-3-Surjective",
  "level": "1",
  "url": "sec-5-3-Surjective.html",
  "type": "Section",
  "number": "5.3",
  "title": "Surjective or Onto Functions",
  "body": " Surjective or Onto Functions  Text of section.  "
},
{
  "id": "sec-5-4-Composition",
  "level": "1",
  "url": "sec-5-4-Composition.html",
  "type": "Section",
  "number": "5.4",
  "title": "Composition of Functions",
  "body": " Composition of Functions  Text of section.  "
},
{
  "id": "sec-5-5-Bijective",
  "level": "1",
  "url": "sec-5-5-Bijective.html",
  "type": "Section",
  "number": "5.5",
  "title": "Bijective Functions and Cardinalities of Sets",
  "body": " Bijective Functions and Cardinalities of Sets  Text of section.  "
},
{
  "id": "sec-5-6-AlgorithmsComplexity",
  "level": "1",
  "url": "sec-5-6-AlgorithmsComplexity.html",
  "type": "Section",
  "number": "5.6",
  "title": "Algorithms and Complexity",
  "body": " Algorithms and Complexity  Text of section.  "
},
{
  "id": "sec-5-7-Summary",
  "level": "1",
  "url": "sec-5-7-Summary.html",
  "type": "Section",
  "number": "5.7",
  "title": "Injective\/Surjective Summary",
  "body": " Injective\/Surjective Summary  Text of section.  "
},
{
  "id": "sec-6-1-WellOrdering",
  "level": "1",
  "url": "sec-6-1-WellOrdering.html",
  "type": "Section",
  "number": "6.1",
  "title": "The Well-Ordering Principle",
  "body": " The Well-Ordering Principle  Text of section.  "
},
{
  "id": "sec-6-2-StandardInduction",
  "level": "1",
  "url": "sec-6-2-StandardInduction.html",
  "type": "Section",
  "number": "6.2",
  "title": "Standard Induction",
  "body": " Standard Induction  Text of section.  "
},
{
  "id": "sec-6-3-StrongInduction",
  "level": "1",
  "url": "sec-6-3-StrongInduction.html",
  "type": "Section",
  "number": "6.3",
  "title": "Strong Induction",
  "body": " Strong Induction  Text of section.  "
},
{
  "id": "sec-7-1-Divisibility",
  "level": "1",
  "url": "sec-7-1-Divisibility.html",
  "type": "Section",
  "number": "7.1",
  "title": "Divisibility",
  "body": " Divisibility  Text of section.  "
},
{
  "id": "sec-7-2-AppliDivAlg",
  "level": "1",
  "url": "sec-7-2-AppliDivAlg.html",
  "type": "Section",
  "number": "7.2",
  "title": "Applications of the Division Algorithm",
  "body": " Applications of the Division Algorithm  Text of section.  "
},
{
  "id": "sec-7-3-PrimesFTA",
  "level": "1",
  "url": "sec-7-3-PrimesFTA.html",
  "type": "Section",
  "number": "7.3",
  "title": "Primes and the Fundamental Theorem of Arithmetic",
  "body": " Primes and the Fundamental Theorem of Arithmetic  Text of section.  "
},
{
  "id": "sec-7-4-ModularArithmetic",
  "level": "1",
  "url": "sec-7-4-ModularArithmetic.html",
  "type": "Section",
  "number": "7.4",
  "title": "Modular Arithmetic",
  "body": " Modular Arithmetic  Text of section.  "
},
{
  "id": "sec-7-5-ModularExp",
  "level": "1",
  "url": "sec-7-5-ModularExp.html",
  "type": "Section",
  "number": "7.5",
  "title": "Modular Exponentiation",
  "body": " Modular Exponentiation  Text of section.  "
},
{
  "id": "sec-7-6-AppliModArith",
  "level": "1",
  "url": "sec-7-6-AppliModArith.html",
  "type": "Section",
  "number": "7.6",
  "title": "Applications of Modular Arithmetic",
  "body": " Applications of Modular Arithmetic  Text of section.  "
},
{
  "id": "sec-8-1-ArithGeomProg",
  "level": "1",
  "url": "sec-8-1-ArithGeomProg.html",
  "type": "Section",
  "number": "8.1",
  "title": "Arithmetic and Geometric Progression",
  "body": " Arithmetic and Geometric Progression  Text of section.  "
},
{
  "id": "sec-8-2-SubsetPermBinom",
  "level": "1",
  "url": "sec-8-2-SubsetPermBinom.html",
  "type": "Section",
  "number": "8.2",
  "title": "Subsets, Permutations and Binomial Theorem",
  "body": " Subsets, Permutations and Binomial Theorem  Text of section.  "
},
{
  "id": "sec-8-3-PIE",
  "level": "1",
  "url": "sec-8-3-PIE.html",
  "type": "Section",
  "number": "8.3",
  "title": "The Principle of Inclusion and Exclusion",
  "body": " The Principle of Inclusion and Exclusion  Text of section.  "
},
{
  "id": "sec-8-4-RecurrenceRel",
  "level": "1",
  "url": "sec-8-4-RecurrenceRel.html",
  "type": "Section",
  "number": "8.4",
  "title": "Recurrence Relations",
  "body": " Recurrence Relations  Text of section.  "
},
{
  "id": "sec-8-5-Pigeonhole",
  "level": "1",
  "url": "sec-8-5-Pigeonhole.html",
  "type": "Section",
  "number": "8.5",
  "title": "The Pigeonhole Principle",
  "body": " The Pigeonhole Principle  Text of section.  "
},
{
  "id": "sec-9-1-DegreesIsomorphism",
  "level": "1",
  "url": "sec-9-1-DegreesIsomorphism.html",
  "type": "Section",
  "number": "9.1",
  "title": "Degrees, Isomorphism",
  "body": " Degrees, Isomorphism  A graph is an abstract model of a network. We are surrounded by networks: social, communication, biological and their study is of interest in many realms, both theoretical and applied. We start with some examples.   Kevin Bacon network   Kevin Bacon is a famous American actor that has appeared in many movies. The Bacon graph or the collaboration graph of actors is the network whose nodes\/points are movie actors, where two actors are connected by an edge (a segment or curve joining the corresponding points) if they have been in a movie together.   The actors network on Kevin Bacon, Cate Blanchett, Dustin Hoffman, Brad Pitt and Meryl Streep, Emma Watson and Bruce Willis     EW = (0, 2.5)  MS = (2, 4.5)  DH = (2, 0.5)  KB = (4.7, 2.7)  CB = (7, 4.5)  BP = (7, 0.5)  BW = (9.5, 2.2)                      EW  MS  DH  KB  CB  BP  BW          gives a small snapshot of this network. For example, Kevin Bacon and Meryl Streep acted in the movie River Wild , Kevin Bacon, Dustin Hoffman and Brad Pitt were in the movie Sleepers , while Cate Blanchett and Kevin Bacon acted in The Gift . At this time, Brad Pitt and Meryl Streep have not been in the same movie so there is no segment\/curve connecting them in . The same situation applies to Cate Blanchett and Dustin Hoffman. Cate Blanchett and Meryl Streep acted in Don't look up . We invite the reader to verify the remaining links involving these actors.  The whole network is much larger and evolves in time as more movies are being made. This network has also led to the notion of the Bacon number which is defined as follows.   Kevin Bacon is the only person with Bacon number .    Any actor that has appeared in a movie with Kevin Bacon gets Bacon number . All the actors in except Kevin Bacon, have Bacon number .    Any actor that has does not have Bacon number and has appeared in a movie with an actor of Bacon number , gets Bacon number .    For , an actor that does not have Bacon number or less, will get Bacon number , if that actor has appeared in a movie with an actor of Bacon number .   If an actor cannot be connected to Kevin Bacon as above via a chain of common movies, then its Bacon number is . Each of the authors of this book has Bacon number , for example.  While there are many people with Bacon number , it appears that the largest (finite) Bacon number is .     Erdős collaboration network   Paul Erdős (1913-1996) was a famous Hungarian mathematician who wrote research papers and had co-authors These numbers are obtained from AMS MathSciNet . There are slightly different numbers at the Erdős Number Project. . Erdős's work has greatly influenced many areas of mathematics, especially discrete mathematics.  Consider the following collaboration network. The members of this network are mathematicians or authors of mathematical papers. Two mathematicians are joined by an edge in this network if they are co-authors on a mathematical paper or book. Of course, this network evolves with time as more papers and books are being published and more co-authorship relations are being created. To avoid amiguities, we focus on the collaboration network at present time.  INSERT FIGURE: The collaboration network of Erdös, Chung, Einstein, Graham and Straus  In this network, Erdős is joined by an edge to Fan Chung, Ron Graham and Ernst Straus, but is not joined by an edge to Albert Einstein. Ernst Straus who wrote a paper with Einstein and wrote a paper with Ron Graham, but did not write a paper with with Fan Chung. The collaboration network with these five people is in Figure ??  Based on the large collaboration network or graph of mathematicians, the notion of the Erdős number has been introduced The first reference seems to be the paper ???. And what is your Erdős number? by Casper Goffman in The American Mathematical Monthly in 1969. . Each mathematician receives a number which (we will define these terms later) is the shortest length of a path from that mathematician to Erdős in the collaboration graph. For now, we can define these numbers as follows.   Erdős is the only person that has Erdős number .    Every co-author of Erdős gets number . Therefore, Chung, Graham and Straus have Erdős number .    Each person that does not have Erdős number , but has written a paper with someone of Erdős number , gets Erdős number . Einstein has Erdős number via Straus.    Each person that does not have Erdős number , but has written a paper with someone of Erdős number , receives Erdős number .    The procedure continues in the same manner similar to the assignment of Bacon numbers earlier. For , a person that does not have Erdős number or less, gets Erdős number if that person has written a paper with someone with Erdős number .   Currently, the largest Erdős number is . Every person that does not have a (finite) Erdős number, gets Erdős number . The authors of this book have the following Erdős numbers:   Novi Bong has Erdős number via Ortrud Oellermann.    Sebastian Cioabă has Erdős number via Noga Alon or Peter Cameron or Brendan McKay or Ram Murty.    Robert Coulter has Erdős number via Aart Blokhuis and Peter Cameron.        An abstract social network\/graph   We want to describe the friendship relations between a finite set of people.  INSERT FIGURE: Another graph\/network example  Assume that we have five people which we represent in Figure ?? as dots or points in the plane: In Figure ??, we draw a segment joining two points if the two persons represented by these points are friends. We can represent these segments as -subsets of the :     The information in Figure ??? can be also described by specifying for each point , the collection of points that are joined by a segment with :   We now give the formal definition of the object encountered in Figure ??.    A graph consists of   a set whose elements are called vertices or nodes,    a set of -subsets of and the elements of are called edges.       We now describe some families of graphs.   The complete graph   Let be a natural number. The complete graph is the graph with vertex set , where any two distinct vertices are adjacent. The complete graph has vertices and edges.    INSERT FIGURE 9.4: The complete graphs on 1, 2, 3, 4, or 5 vertices   The cycle graph   Let be a natural number. The cycle graph or the cycle on vertices is the graph with vertex set , where is adjacent to if or . The cycle has vertices and edges.    INSERT FIGURE 9.5: The cycles on 3, 4, or 5 vertices   The path graph   Let be a natural number. The path graph or the path on vertices is the graph with vertex set , where is adjacent to for any . The path has vertices and edges.    INSERT FIGURE 9.6: The paths on 1, 2, 3, 4, or 5 vertices  INSERT FIGURE 9.7: A small network of university courses   Another example of network   Figure ?? shows another small network. The nodes correspond to some university courses and for any distinct , we draw an edge between and if there is at least one student taking the courses and . For example, there is at least one student in both and while and do not share any students. Assume that we want to schedule final exams for these courses. If there is a student taking the courses and , then the final exams for these courses cannot have the same time slot. For example, and cannot be scheduled at the same time while and may be scheduled in the same time slot.  What is the minimum number of exam slots that we can use for the courses in Figure?? ? We will answer this question in Section \"COLORING\".  To start with this question, we observe that and cannot be scheduled in the same slot. Also, the same is true for and as well as for and . Therefore, we need at least three distinct time slots to schedule these exams.      Let and be two graphs. We say that the graphs and are isomorphic if there is a bijective function such that     Informally, a graph isomorphism from to is a relabeling of the vertices of that preserves edges and non-edges.    The two graphs in Figure ?? are isomorphic. The reader is invited to determine (with proof) a bijection between their vertex sets that preserves adjacency and non-adjacency.    Insert FIGURE 9.8: Two isomorphic graphs    The graph in Figure ?? is isomorphic to the graph in Figure ?? . To see this, define the function , for . This function is a bijection and satisfies the condition that       Figure ?? and Figure ?? are the geometric representations of the same graph. In this situation, the drawings in Figure ?? and Figure ?? are more concise than the combinatorial description above. In other situations, when the number of vertices and edges is large, it may be difficult to deduce any information from such drawings, and one has to use the combinatorial definition of the graph to determine its properties.    Insert FIGURE 9.9  At the first glance, the graph\/network in Figures ?? and ?? seems to be a geometric object, but what matters in these figures are the vertices\/nodes (or points) and the edges (the segments\/curves connecting pairs of vertices), not the size of the dots or the length of the segments or curves joining them.  As before, the information in Figure ?? can be also expressed by writing down for each person\/vertex , the set of people that knows or the vertices that are adjacent to :   Another way to represent a graph is using a two-dimensional array or matrix whose rows correspond to the vertices and whose columns are labeled by the edges in , where the entry is defined as     We write the matrix corresponding to Figure ?? below. The rows of correspond to the vertices of the graph and are listed in the order . The columns of are labeled after the edges of the graph and are in lexicographic order:      For a given row\/vertex , the number of ones in that row equals the number of edges that contain , also called the degree of the vertex of and denoted by . In the table below, we calculate the number of neighbors of each vertex of the graph in Figure ?? .  CHECK WHAT IS HERE    If we add the numbers in the table above, we get . Note that the number of edges of the graph in Figure ?? .    Let be a graph. For a vertex , the degree, denoted by or , of is defined as the number of edges that contain .     Handshaking Lemma   If is a graph, then      The proof of this result has been mentioned already in some of our examples. We give a proof via the vertex-edge incidence matrix introduced earlier. The rows of correspond to the vertices of and the columns of are labeled after the edges of .  For each vertex of , if is an edge containing and if is an edge not containing . The -th row will contain entries equal to one and the rest of its entries will be zero. Hence, the sum of the entries of the row of in equals . Adding up the row sums of the matrix , we obtain that the sum of all the entries of is   On the other hand, for each column of , there are exactly two entries equal to one (the ones corresponding to the endpoints of ) while the other entries equal zero. Hence, the sum of the entries of equals   Therefore, the sum of the entries of equals This finishes our proof.     If is a finite graph, then the sum of its degrees is an even non-negative integer.    Isomorphic graphs share many properties.    Let and be two graphs. If is an isomorphism from to , then    and have the same number of vertices,     and have the same degree sequences,     and have the same number of edges.           Because is an isomorphism, it means that is a bijection and therefore, . This means that and have the same number of vertices.    Let . We prove that the degree of in equals the degree of in . Assume that the neighbors of in are , where . Let . Because and are adjacent in , and are adjacent in . Also, because is a bijection and are distinct elements of , are distinct elements of .  We claim that the only neighbors of are . Assume that has another neighbor . Denote . If and were not adjacent, then and would be not adjacent, contradiction. Thus, is a neighbor of . Also, because , we must have that . Therefore, is a neighbor of different from , contradiction with the definition of . Hence, the neighbors of in are . This proves that .    Let and assume that and , where for each . From the previous part of the proof, we know that for each . This shows that the graphs and have the same degree sequence.      Note that having the same number of vertices, the same number of edges and the same degree sequence are necessary conditions for two graphs to be isomorphic, but they are not sufficient.    Consider the two graphs on vertices in the figure below. The graph on the left is the cycle with vertex set , where if and only if . The graph on the right consists of two disjoint copies of the cycle or complete graph on vertices. Its vertex set is and its edges are   Insert FIGURE 9.10: Two non-isomorphic graphs with degree sequence  They both have degree sequence , but are not isomorphic. This may feel obvious from Figure ?? , but it still requires a proof.  We use proof by contradiction. Assume that there is an isomorphism from to .  Without loss of generality, assume that . Because is adjacent to , is adjacent to . Again, without loss of generality, assume that . Because , is adjacent to . Therefore, . Now and are not adjacent and therefore, and are not adjacent, contradiction. This proves that the graphs and are not isomorphic.    The previous example shows that a proof of graph non-isomorphism is by contradiction. On the other hand to show that a graph and are isomorphic, one has to present a function and prove that is a bijection and that if and only if for any .    Consider the two graphs in Figure ?? .  INSERT FIGURE 9.11: Two isomorphic graphs with degree sequence (3,3,3,3,3,3).  The graph on the left has vertex set and if and only if . The graph on the right has vertex set , where if and only if and .  We claim that the graphs and are isomorphic.  To do this, we define the function where It is clear that is a bijection.  The only left to check to verify that sends edges to edges and non-edges.     Conversely, one may ask how can we tell if a given sequence of non-negative integers is the degree sequence of a graph.    Let and be a collection of non-negative integers. We say that is graphic if there is a graph with vertex set such that for .      The sequence is graphic because the graph with three vertices and no edges has the degree sequence . The sequence is graphic as the complete graph on two vertices has degree sequence .      The sequence is graphic because the path on three vertices has degree sequence .      The sequence is not graphic. By contradiction, assume that there is a graph with degree sequence . By Corollary , the sum of the degrees should be a non-negative even integer, but it is not. This contradiction shows that the sequence is not graphic.      The sequence is not graphic. By contradiction, assume that there is a graph with degree sequence . This means that has three vertices, let us call them and and that two of them, say and have degree and the other vertex, , has degree . Because has degree and there are only three vertices in the graph, it means that must be adjacent to both and . This implies that , contradiction with . This proves that the sequence is not graphic.      Consider the sequence . Some experimentation will show us that this sequence is graphic as the complete graph has the degree sequence .      The sequence is also graphic, and that it can be realized by or the union of two disjoint copies of , see Figure ?? .      Is it possible to have a network of people such that each person has exactly friends in this group. We assume that the friendship relationship is symmetric, namely that if is a friend of , then is a friend of . By our previous discussions, the problem above is equivalent to the existence of a graph on vertices, where the degree of each vertex is . If that were possible, then by the Handshaking Lemma, , where is the set of edges in this graph. That implies , contradiction as the is a natural number. This exercise proves that the sequence is not graphic.      Let be a non-negative integer. A graph is called -regular if each vertex of has degree .    The previous example shows that there are no -regular graphs on vertices. More generally, the following result holds.    If and are two odd natural number such that , then there are no -regular graphs on vertices.     We use proof by contradiction. Assume that there exists a -regular graph on vertices and let be one such graph. The number of edges is a natural number and therefore, is an even natural number.  By the Handshaking Lemma, . Because and are odd, is odd. Therefore, is odd, contradiction with even.   One may wonder what happens for other values of and . Let us start with some examples.    If and , then there is a -regular graph on vertices, namely the cycle on vertices. Actually, if , then there will be at least two -regular graphs on vertices. For example, if , we have two -regular graphs on vertices, see Figure ?? .      Let be a connected graph.   If is -regular, then is the complete graph .    If is -regular, then is a cycle.        Assume that for some .   Assume that is -regular. This means that each vertex of has degree one. We will prove that , and and are adjacent.  By contradiction, assume that .  Consider the vertex . Because , there is a exactly one vertex in that is adjacent with . Without loss of generality, assume that this vertex is . Consider now the vertex . It cannot be adjacent to or as that would imply that or . Hence, is adjacent to another vertex, say , and is the only neighbor of . Because the graph is connected, it must contain a path from to . However, there is no such path because is only adjacent to and is only adjacent to . This is a contradiction with our assumption that .  If , then and . This means that , contradiction with .  If , then . Because , and must be adjacent. Hence, is the complete graph .    Assume that is a -regular connected graph.  Consider the vertex . Without loss of generality, assume that it is adjacent to . Because and is adjacent to , has precisely one other neighbor, let us call it .  If , because , we must also have that and are adjacent. Therefore, the graph is the cycle on three vertices in this case.  If , then, because and is adjacent to , has precisely one other neighbor. Without loss of generality, assume that this neighbor is .  If , because , we must have that and are adjacent. Hence, the graph is the cycle on four vertices in this case.  If , then, because and is adjacent to , there is exactly another neighbor of . Without loss of generality, assume that this neighbor is .  If , because , we must have that and are adjacent. Therefore, the graph is the cycle on vertices in this situation.  If , the proof continues as above and leads to being the cycle on vertices.        Let be a graph.   If is -regular, then is the disjoint union of one or more complete graphs .    If is -regular, then is the disjoint union of cycles.         The previous result does not extend to -regular for .  However, we can show that for any natural number and any such that with even, there is a -regular graph on vertices.  Because is even, we get that is even or is even.  If is even, let us write , for .  We construct a -regular graph on vertices as follows:   The vertex set of is the set of integers modulo . Informally, think of the vertices of as the nodes of a regular -gon.    We define the edges of the graph as follows. For each vertex , the neighbors of are and , where all the additions and subtractions are done modulo . Informally, each vertex is adjacent to the closest clockwise nodes and to the closest counterclockwise nodes of of the regular -gon.     When and , the vertices of the graph are the integers modulo : , and and are adjacent if and only if . The graph is the graph on the left in Figure ?? .  When and , the vertices of the graph are the integers modulo : , and and are adjacent if and only if . The graph is the graph on the right in Figure ?? .  INSERT FIGURE 9.12 Two 4-regular graph  If is odd, then must be even. Denote and , for .  Because , we first construct as above. This graph has vertices and is -regular. To change this graph into a -regular graph, for each , make and adjacent. Denote by the resulting graph.  INSERT FIGURE 9.13 A 5-regular graph  See Figure ?? for an illustration of for and . The vertices are the integers modulo : and if and only if .    We now present an recursive algorithm that may be used to determine whether or not a given sequence is graphic. This is based on the following theorem which was obtained by Havel in 1955, and independently by Hakimi in 1962 and is now known as the Havel-Hakimi theorem or algorithm.   Havel-Hakimi   Let . Assume that is non-increasing sequence of non-negative integers, .  Let . The sequence is graphic if and only if the sequence is graphic.     Assume that is a graphic sequence. This means that there is a graph with vertex set such that   Construct a new graph by adding a new vertex to the vertex set of and by adding the edges The degree of equals .  For , the vertex has degree in and therefore, its degree in will be because gets a new neighbor in .  For , the vertex has degree in and does not get any new neighbors in . Therefore, the degree of in is also .  Hence, for each , the degree of in equals . This proves that the sequence is graphic.  Assume now that is graphic. Therefore, there is a graph , where , such that for each .  Recall that . If is adjacent to , then let be the graph obtained from by deleting and the edges containing it: The vertex set of is .  For each , the degree of in equals degree of in minus one as loses the edge in . Therefore, the degree of in equals .  On the other hand, for each , the degree of the vertex in equals which is the degree of in .  Hence, the degree sequence of is . This finishes the proof of this case.  Assume that is not adjacent each vertex in the set .  Let be the smallest element of the set with the property that is not adjacent to . Because has degree and is not adjacent to every vertex in the set , there must be such that is adjacent to .  Because and , we must have that . Also, is not adjacent to and is adjacent to . Therefore, must have a neighbor that (for some ) that is not adjacent to , see the left side of Figure ?? .  INSERT FIGURE 9.14  Construct a new graph from as follows.  The vertex set of is the same as the one of ,   The edge set of is obtained from by deleting the two edges and adding the two edges (see the right side of Figure ?? ):   At this point, the key observation is the degrees sequence of is the same as the degree sequence of . In the graph , the number of neighbors of that are in the set is strictly larger than the corresponding number in . By continuing the above procedure, we will end up with a graph that has the same degree sequence as and where the vertex is adjacent to each of the vertices in the set . In that situation, we can proceed as in the first half of this proof and conclude that is graphic. This finishes the proof.   We illustrate the previous theorem with some examples. The idea of each of these examples is to repeatedly apply Theorem and reduce the initial sequence to a smaller sequence for which we can decide if it is graphic or not.    Consider the sequence . We have that and for . By Theorem , is graphic if and only if is graphic.  In order to apply Theorem , we have to use a non-increasing sequence. Note that as ordered -tuples , but is graphic if and only if is graphic.  By Theorem , is graphic if and only if is graphic.  INSERT FIGURE 9.15  The sequence is graphic as it is the degree sequence of two disjoint edges or complete graphs , see Figure ?? . Working our way backwards, this means that is also graphic. Note that is the degree sequence of the path and also of the disjoint union of and .      Consider the sequence . The first test to check if it is graphic is to see if the sum of the entries is even. In this case, which is odd. Therefore, by Prop , the sequence is not graphic.      Consider the sequence . The sum of these entries is even, but that does not imply that the sequence is graphic. We have to use the Havel-Hakimi Theorem :   Note that there are several graphs with degree sequence , see Figure ?? . We leave it as an exercise to the reader to show that these are the only graphs with degree sequence .  INSERT FIGURE 9.16  Based on the previous arguments, we deduce that is graphic. See Figure ?? for one graph with this degree sequence. We leave it as an exercise for the reader to figure if there are other graphs with this degree sequence.  INSERT FIGURE 9.17    In a 1991 article title Why Your Friends Have More Friends Than You Do in the American Journal of Sociology, Scott Feld argues that    the mean number of friends of friends is always greater than the mean number of friends of individuals .   Feld's assertion can be stated using graph theory as follows. A friendship network can be represented by a graph , where is a finite set of people and and are adjacent if and only if they are friends. The number of friends of person equals the degree of the vertex in . The mean number of friends of individuals above is the average degree   A given person has exactly friends. Each friend of has exactly friends. Therefore, the mean number of friends of 's friends equals Furthermore, the mean number of friends of friends equals   Feld's assertion is the following proposition.    If is a graph, then     Before we give a proof of this result, let us consider some examples.    The graph in the Figure ?? is one of the examples considered by Feld in his paper.  INSERT FIGURE 9.18  In the table below, we compute the degree and the mean degrees of the neighbors of the vertices , for .                          1  4  3  2  1  4  3  2     4  2.75  10\/3  2  2  3  10\/3  3.5     The values of the degrees from the second row of the table above can be seen easily from Figure ?? .  For the values of , , in the last row of the table above, we have to do some computations.  The vertex has exactly one neighbor which has degree . Hence, . Observe that .  The neighbors of are and their degrees are , respectively. Therefore, Note that in this case .  Similarly, the neighbors of are and their degrees are , respectively. Hence, Also, .  For the graph in Figure ?? , the average degree is the average of the first row in the table below: The average of the average degrees of the neighbors is the average of the second row in the table below:   Therefore, the inequality is true for this graph.      Consider the graph in Figure ?? . We write below the values of and for .                                    In this situation, the average degree is while the average of the values in the last row is Hence, inequality is true for this graph as well.  Before we proceed to the proof of , we inspect the above expressions in more detail. First, we rewrite the sum of the degrees as in the proof of the Handshaking Lemma: Also,   Note that for any positive numbers and , we have that To see why this is true, let us calculate the difference between the left hand-side and the right hand-side above: Because and are positive, must be positive. As the square of every real number is non-negative, . Hence, and this proves that .  Applying this inequality to all the pairs of vertices with and adjacent, we get that Therefore,       If is a -regular graph for some , then for any vertex . Therefore, holds with equality in this case.    These examples are useful in trying to understand , but they are not sufficient to prove Proposition . We give a general proof below that is similar to the argument in Example .   Prop.  Let be a graph. The inequality is equivalent to the inequality below: From the previous examples, we know that it is not true that for any vertex so we have to try another way.  It is useful to unpack and understand as follows: As before, for any edge , . Hence, Thus, as claimed.   The information about the graph\/network in Figure ?? and Figure ?? can be written in an equivalent form in a -dimensional array or matrix , where   the rows and columns of correspond to the vertices\/nodes ,    in the row and column , we have that    Therefore, For students familiar with linear algebra, the two-dimensional array above is an example of a symmetric matrix.    Let be a graph. The adjacency matrix of is the square matrix whose rows and columns correspond to the set of vertices and where for any , the -th entry of is defined as     For the readers familiar with linear algebra, the following result shows a close connection between the powers of the adjacency matrix and the numbers of certain walks in a graph.    Let be a graph. If is a natural number, then for any vertices , the number of walks of length between and equals .     "
},
{
  "id": "sec-9-1-DegreesIsomorphism-3",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-3",
  "type": "Example",
  "number": "9.1.1",
  "title": "Kevin Bacon network.",
  "body": " Kevin Bacon network   Kevin Bacon is a famous American actor that has appeared in many movies. The Bacon graph or the collaboration graph of actors is the network whose nodes\/points are movie actors, where two actors are connected by an edge (a segment or curve joining the corresponding points) if they have been in a movie together.   The actors network on Kevin Bacon, Cate Blanchett, Dustin Hoffman, Brad Pitt and Meryl Streep, Emma Watson and Bruce Willis     EW = (0, 2.5)  MS = (2, 4.5)  DH = (2, 0.5)  KB = (4.7, 2.7)  CB = (7, 4.5)  BP = (7, 0.5)  BW = (9.5, 2.2)                      EW  MS  DH  KB  CB  BP  BW          gives a small snapshot of this network. For example, Kevin Bacon and Meryl Streep acted in the movie River Wild , Kevin Bacon, Dustin Hoffman and Brad Pitt were in the movie Sleepers , while Cate Blanchett and Kevin Bacon acted in The Gift . At this time, Brad Pitt and Meryl Streep have not been in the same movie so there is no segment\/curve connecting them in . The same situation applies to Cate Blanchett and Dustin Hoffman. Cate Blanchett and Meryl Streep acted in Don't look up . We invite the reader to verify the remaining links involving these actors.  The whole network is much larger and evolves in time as more movies are being made. This network has also led to the notion of the Bacon number which is defined as follows.   Kevin Bacon is the only person with Bacon number .    Any actor that has appeared in a movie with Kevin Bacon gets Bacon number . All the actors in except Kevin Bacon, have Bacon number .    Any actor that has does not have Bacon number and has appeared in a movie with an actor of Bacon number , gets Bacon number .    For , an actor that does not have Bacon number or less, will get Bacon number , if that actor has appeared in a movie with an actor of Bacon number .   If an actor cannot be connected to Kevin Bacon as above via a chain of common movies, then its Bacon number is . Each of the authors of this book has Bacon number , for example.  While there are many people with Bacon number , it appears that the largest (finite) Bacon number is .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-4",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-4",
  "type": "Example",
  "number": "9.1.3",
  "title": "Erdős collaboration network.",
  "body": " Erdős collaboration network   Paul Erdős (1913-1996) was a famous Hungarian mathematician who wrote research papers and had co-authors These numbers are obtained from AMS MathSciNet . There are slightly different numbers at the Erdős Number Project. . Erdős's work has greatly influenced many areas of mathematics, especially discrete mathematics.  Consider the following collaboration network. The members of this network are mathematicians or authors of mathematical papers. Two mathematicians are joined by an edge in this network if they are co-authors on a mathematical paper or book. Of course, this network evolves with time as more papers and books are being published and more co-authorship relations are being created. To avoid amiguities, we focus on the collaboration network at present time.  INSERT FIGURE: The collaboration network of Erdös, Chung, Einstein, Graham and Straus  In this network, Erdős is joined by an edge to Fan Chung, Ron Graham and Ernst Straus, but is not joined by an edge to Albert Einstein. Ernst Straus who wrote a paper with Einstein and wrote a paper with Ron Graham, but did not write a paper with with Fan Chung. The collaboration network with these five people is in Figure ??  Based on the large collaboration network or graph of mathematicians, the notion of the Erdős number has been introduced The first reference seems to be the paper ???. And what is your Erdős number? by Casper Goffman in The American Mathematical Monthly in 1969. . Each mathematician receives a number which (we will define these terms later) is the shortest length of a path from that mathematician to Erdős in the collaboration graph. For now, we can define these numbers as follows.   Erdős is the only person that has Erdős number .    Every co-author of Erdős gets number . Therefore, Chung, Graham and Straus have Erdős number .    Each person that does not have Erdős number , but has written a paper with someone of Erdős number , gets Erdős number . Einstein has Erdős number via Straus.    Each person that does not have Erdős number , but has written a paper with someone of Erdős number , receives Erdős number .    The procedure continues in the same manner similar to the assignment of Bacon numbers earlier. For , a person that does not have Erdős number or less, gets Erdős number if that person has written a paper with someone with Erdős number .   Currently, the largest Erdős number is . Every person that does not have a (finite) Erdős number, gets Erdős number . The authors of this book have the following Erdős numbers:   Novi Bong has Erdős number via Ortrud Oellermann.    Sebastian Cioabă has Erdős number via Noga Alon or Peter Cameron or Brendan McKay or Ram Murty.    Robert Coulter has Erdős number via Aart Blokhuis and Peter Cameron.      "
},
{
  "id": "sec-9-1-DegreesIsomorphism-5",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-5",
  "type": "Example",
  "number": "9.1.4",
  "title": "An abstract social network\/graph.",
  "body": " An abstract social network\/graph   We want to describe the friendship relations between a finite set of people.  INSERT FIGURE: Another graph\/network example  Assume that we have five people which we represent in Figure ?? as dots or points in the plane: In Figure ??, we draw a segment joining two points if the two persons represented by these points are friends. We can represent these segments as -subsets of the :    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-8",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-8",
  "type": "Definition",
  "number": "9.1.5",
  "title": "",
  "body": "  A graph consists of   a set whose elements are called vertices or nodes,    a set of -subsets of and the elements of are called edges.      "
},
{
  "id": "sec-9-1-DegreesIsomorphism-10",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-10",
  "type": "Example",
  "number": "9.1.6",
  "title": "The complete graph.",
  "body": " The complete graph   Let be a natural number. The complete graph is the graph with vertex set , where any two distinct vertices are adjacent. The complete graph has vertices and edges.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-12",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-12",
  "type": "Example",
  "number": "9.1.7",
  "title": "The cycle graph.",
  "body": " The cycle graph   Let be a natural number. The cycle graph or the cycle on vertices is the graph with vertex set , where is adjacent to if or . The cycle has vertices and edges.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-14",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-14",
  "type": "Example",
  "number": "9.1.8",
  "title": "The path graph.",
  "body": " The path graph   Let be a natural number. The path graph or the path on vertices is the graph with vertex set , where is adjacent to for any . The path has vertices and edges.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-17",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-17",
  "type": "Example",
  "number": "9.1.9",
  "title": "Another example of network.",
  "body": " Another example of network   Figure ?? shows another small network. The nodes correspond to some university courses and for any distinct , we draw an edge between and if there is at least one student taking the courses and . For example, there is at least one student in both and while and do not share any students. Assume that we want to schedule final exams for these courses. If there is a student taking the courses and , then the final exams for these courses cannot have the same time slot. For example, and cannot be scheduled at the same time while and may be scheduled in the same time slot.  What is the minimum number of exam slots that we can use for the courses in Figure?? ? We will answer this question in Section \"COLORING\".  To start with this question, we observe that and cannot be scheduled in the same slot. Also, the same is true for and as well as for and . Therefore, we need at least three distinct time slots to schedule these exams.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-18",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-18",
  "type": "Definition",
  "number": "9.1.10",
  "title": "",
  "body": "  Let and be two graphs. We say that the graphs and are isomorphic if there is a bijective function such that    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-20",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-20",
  "type": "Example",
  "number": "9.1.11",
  "title": "",
  "body": "  The two graphs in Figure ?? are isomorphic. The reader is invited to determine (with proof) a bijection between their vertex sets that preserves adjacency and non-adjacency.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-22",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-22",
  "type": "Example",
  "number": "9.1.12",
  "title": "",
  "body": "  The graph in Figure ?? is isomorphic to the graph in Figure ?? . To see this, define the function , for . This function is a bijection and satisfies the condition that    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-23",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-23",
  "type": "Example",
  "number": "9.1.13",
  "title": "",
  "body": "  Figure ?? and Figure ?? are the geometric representations of the same graph. In this situation, the drawings in Figure ?? and Figure ?? are more concise than the combinatorial description above. In other situations, when the number of vertices and edges is large, it may be difficult to deduce any information from such drawings, and one has to use the combinatorial definition of the graph to determine its properties.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-28",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-28",
  "type": "Example",
  "number": "9.1.14",
  "title": "",
  "body": "  We write the matrix corresponding to Figure ?? below. The rows of correspond to the vertices of the graph and are listed in the order . The columns of are labeled after the edges of the graph and are in lexicographic order:     "
},
{
  "id": "sec-9-1-DegreesIsomorphism-32",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-32",
  "type": "Definition",
  "number": "9.1.15",
  "title": "",
  "body": "  Let be a graph. For a vertex , the degree, denoted by or , of is defined as the number of edges that contain .   "
},
{
  "id": "prop-handshake_lemma",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#prop-handshake_lemma",
  "type": "Proposition",
  "number": "9.1.16",
  "title": "Handshaking Lemma.",
  "body": " Handshaking Lemma   If is a graph, then    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-34",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-34",
  "type": "Proof",
  "number": "9.1.1",
  "title": "",
  "body": " The proof of this result has been mentioned already in some of our examples. We give a proof via the vertex-edge incidence matrix introduced earlier. The rows of correspond to the vertices of and the columns of are labeled after the edges of .  For each vertex of , if is an edge containing and if is an edge not containing . The -th row will contain entries equal to one and the rest of its entries will be zero. Hence, the sum of the entries of the row of in equals . Adding up the row sums of the matrix , we obtain that the sum of all the entries of is   On the other hand, for each column of , there are exactly two entries equal to one (the ones corresponding to the endpoints of ) while the other entries equal zero. Hence, the sum of the entries of equals   Therefore, the sum of the entries of equals This finishes our proof.  "
},
{
  "id": "cor-sum_degrees_even",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#cor-sum_degrees_even",
  "type": "Corollary",
  "number": "9.1.17",
  "title": "",
  "body": "  If is a finite graph, then the sum of its degrees is an even non-negative integer.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-37",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-37",
  "type": "Proposition",
  "number": "9.1.18",
  "title": "",
  "body": "  Let and be two graphs. If is an isomorphism from to , then    and have the same number of vertices,     and have the same degree sequences,     and have the same number of edges.      "
},
{
  "id": "sec-9-1-DegreesIsomorphism-38",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-38",
  "type": "Proof",
  "number": "9.1.2",
  "title": "",
  "body": "    Because is an isomorphism, it means that is a bijection and therefore, . This means that and have the same number of vertices.    Let . We prove that the degree of in equals the degree of in . Assume that the neighbors of in are , where . Let . Because and are adjacent in , and are adjacent in . Also, because is a bijection and are distinct elements of , are distinct elements of .  We claim that the only neighbors of are . Assume that has another neighbor . Denote . If and were not adjacent, then and would be not adjacent, contradiction. Thus, is a neighbor of . Also, because , we must have that . Therefore, is a neighbor of different from , contradiction with the definition of . Hence, the neighbors of in are . This proves that .    Let and assume that and , where for each . From the previous part of the proof, we know that for each . This shows that the graphs and have the same degree sequence.     "
},
{
  "id": "sec-9-1-DegreesIsomorphism-40",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-40",
  "type": "Example",
  "number": "9.1.19",
  "title": "",
  "body": "  Consider the two graphs on vertices in the figure below. The graph on the left is the cycle with vertex set , where if and only if . The graph on the right consists of two disjoint copies of the cycle or complete graph on vertices. Its vertex set is and its edges are   Insert FIGURE 9.10: Two non-isomorphic graphs with degree sequence  They both have degree sequence , but are not isomorphic. This may feel obvious from Figure ?? , but it still requires a proof.  We use proof by contradiction. Assume that there is an isomorphism from to .  Without loss of generality, assume that . Because is adjacent to , is adjacent to . Again, without loss of generality, assume that . Because , is adjacent to . Therefore, . Now and are not adjacent and therefore, and are not adjacent, contradiction. This proves that the graphs and are not isomorphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-42",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-42",
  "type": "Example",
  "number": "9.1.20",
  "title": "",
  "body": "  Consider the two graphs in Figure ?? .  INSERT FIGURE 9.11: Two isomorphic graphs with degree sequence (3,3,3,3,3,3).  The graph on the left has vertex set and if and only if . The graph on the right has vertex set , where if and only if and .  We claim that the graphs and are isomorphic.  To do this, we define the function where It is clear that is a bijection.  The only left to check to verify that sends edges to edges and non-edges.    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-44",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-44",
  "type": "Definition",
  "number": "9.1.21",
  "title": "",
  "body": "  Let and be a collection of non-negative integers. We say that is graphic if there is a graph with vertex set such that for .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-45",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-45",
  "type": "Example",
  "number": "9.1.22",
  "title": "",
  "body": "  The sequence is graphic because the graph with three vertices and no edges has the degree sequence . The sequence is graphic as the complete graph on two vertices has degree sequence .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-46",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-46",
  "type": "Example",
  "number": "9.1.23",
  "title": "",
  "body": "  The sequence is graphic because the path on three vertices has degree sequence .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-47",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-47",
  "type": "Example",
  "number": "9.1.24",
  "title": "",
  "body": "  The sequence is not graphic. By contradiction, assume that there is a graph with degree sequence . By Corollary , the sum of the degrees should be a non-negative even integer, but it is not. This contradiction shows that the sequence is not graphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-48",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-48",
  "type": "Example",
  "number": "9.1.25",
  "title": "",
  "body": "  The sequence is not graphic. By contradiction, assume that there is a graph with degree sequence . This means that has three vertices, let us call them and and that two of them, say and have degree and the other vertex, , has degree . Because has degree and there are only three vertices in the graph, it means that must be adjacent to both and . This implies that , contradiction with . This proves that the sequence is not graphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-49",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-49",
  "type": "Example",
  "number": "9.1.26",
  "title": "",
  "body": "  Consider the sequence . Some experimentation will show us that this sequence is graphic as the complete graph has the degree sequence .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-50",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-50",
  "type": "Example",
  "number": "9.1.27",
  "title": "",
  "body": "  The sequence is also graphic, and that it can be realized by or the union of two disjoint copies of , see Figure ?? .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-51",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-51",
  "type": "Example",
  "number": "9.1.28",
  "title": "",
  "body": "  Is it possible to have a network of people such that each person has exactly friends in this group. We assume that the friendship relationship is symmetric, namely that if is a friend of , then is a friend of . By our previous discussions, the problem above is equivalent to the existence of a graph on vertices, where the degree of each vertex is . If that were possible, then by the Handshaking Lemma, , where is the set of edges in this graph. That implies , contradiction as the is a natural number. This exercise proves that the sequence is not graphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-52",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-52",
  "type": "Definition",
  "number": "9.1.29",
  "title": "",
  "body": "  Let be a non-negative integer. A graph is called -regular if each vertex of has degree .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-54",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-54",
  "type": "Proposition",
  "number": "9.1.30",
  "title": "",
  "body": "  If and are two odd natural number such that , then there are no -regular graphs on vertices.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-55",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-55",
  "type": "Proof",
  "number": "9.1.3",
  "title": "",
  "body": " We use proof by contradiction. Assume that there exists a -regular graph on vertices and let be one such graph. The number of edges is a natural number and therefore, is an even natural number.  By the Handshaking Lemma, . Because and are odd, is odd. Therefore, is odd, contradiction with even.  "
},
{
  "id": "sec-9-1-DegreesIsomorphism-57",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-57",
  "type": "Example",
  "number": "9.1.31",
  "title": "",
  "body": "  If and , then there is a -regular graph on vertices, namely the cycle on vertices. Actually, if , then there will be at least two -regular graphs on vertices. For example, if , we have two -regular graphs on vertices, see Figure ?? .   "
},
{
  "id": "prop-2regcycle",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#prop-2regcycle",
  "type": "Proposition",
  "number": "9.1.32",
  "title": "",
  "body": "  Let be a connected graph.   If is -regular, then is the complete graph .    If is -regular, then is a cycle.      "
},
{
  "id": "sec-9-1-DegreesIsomorphism-59",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-59",
  "type": "Proof",
  "number": "9.1.4",
  "title": "",
  "body": " Assume that for some .   Assume that is -regular. This means that each vertex of has degree one. We will prove that , and and are adjacent.  By contradiction, assume that .  Consider the vertex . Because , there is a exactly one vertex in that is adjacent with . Without loss of generality, assume that this vertex is . Consider now the vertex . It cannot be adjacent to or as that would imply that or . Hence, is adjacent to another vertex, say , and is the only neighbor of . Because the graph is connected, it must contain a path from to . However, there is no such path because is only adjacent to and is only adjacent to . This is a contradiction with our assumption that .  If , then and . This means that , contradiction with .  If , then . Because , and must be adjacent. Hence, is the complete graph .    Assume that is a -regular connected graph.  Consider the vertex . Without loss of generality, assume that it is adjacent to . Because and is adjacent to , has precisely one other neighbor, let us call it .  If , because , we must also have that and are adjacent. Therefore, the graph is the cycle on three vertices in this case.  If , then, because and is adjacent to , has precisely one other neighbor. Without loss of generality, assume that this neighbor is .  If , because , we must have that and are adjacent. Hence, the graph is the cycle on four vertices in this case.  If , then, because and is adjacent to , there is exactly another neighbor of . Without loss of generality, assume that this neighbor is .  If , because , we must have that and are adjacent. Therefore, the graph is the cycle on vertices in this situation.  If , the proof continues as above and leads to being the cycle on vertices.     "
},
{
  "id": "sec-9-1-DegreesIsomorphism-60",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-60",
  "type": "Corollary",
  "number": "9.1.33",
  "title": "",
  "body": "  Let be a graph.   If is -regular, then is the disjoint union of one or more complete graphs .    If is -regular, then is the disjoint union of cycles.      "
},
{
  "id": "sec-9-1-DegreesIsomorphism-61",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-61",
  "type": "Example",
  "number": "9.1.34",
  "title": "",
  "body": "  The previous result does not extend to -regular for .  However, we can show that for any natural number and any such that with even, there is a -regular graph on vertices.  Because is even, we get that is even or is even.  If is even, let us write , for .  We construct a -regular graph on vertices as follows:   The vertex set of is the set of integers modulo . Informally, think of the vertices of as the nodes of a regular -gon.    We define the edges of the graph as follows. For each vertex , the neighbors of are and , where all the additions and subtractions are done modulo . Informally, each vertex is adjacent to the closest clockwise nodes and to the closest counterclockwise nodes of of the regular -gon.     When and , the vertices of the graph are the integers modulo : , and and are adjacent if and only if . The graph is the graph on the left in Figure ?? .  When and , the vertices of the graph are the integers modulo : , and and are adjacent if and only if . The graph is the graph on the right in Figure ?? .  INSERT FIGURE 9.12 Two 4-regular graph  If is odd, then must be even. Denote and , for .  Because , we first construct as above. This graph has vertices and is -regular. To change this graph into a -regular graph, for each , make and adjacent. Denote by the resulting graph.  INSERT FIGURE 9.13 A 5-regular graph  See Figure ?? for an illustration of for and . The vertices are the integers modulo : and if and only if .   "
},
{
  "id": "thm-havel_hakimi",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#thm-havel_hakimi",
  "type": "Theorem",
  "number": "9.1.35",
  "title": "Havel-Hakimi.",
  "body": " Havel-Hakimi   Let . Assume that is non-increasing sequence of non-negative integers, .  Let . The sequence is graphic if and only if the sequence is graphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-64",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-64",
  "type": "Proof",
  "number": "9.1.5",
  "title": "",
  "body": " Assume that is a graphic sequence. This means that there is a graph with vertex set such that   Construct a new graph by adding a new vertex to the vertex set of and by adding the edges The degree of equals .  For , the vertex has degree in and therefore, its degree in will be because gets a new neighbor in .  For , the vertex has degree in and does not get any new neighbors in . Therefore, the degree of in is also .  Hence, for each , the degree of in equals . This proves that the sequence is graphic.  Assume now that is graphic. Therefore, there is a graph , where , such that for each .  Recall that . If is adjacent to , then let be the graph obtained from by deleting and the edges containing it: The vertex set of is .  For each , the degree of in equals degree of in minus one as loses the edge in . Therefore, the degree of in equals .  On the other hand, for each , the degree of the vertex in equals which is the degree of in .  Hence, the degree sequence of is . This finishes the proof of this case.  Assume that is not adjacent each vertex in the set .  Let be the smallest element of the set with the property that is not adjacent to . Because has degree and is not adjacent to every vertex in the set , there must be such that is adjacent to .  Because and , we must have that . Also, is not adjacent to and is adjacent to . Therefore, must have a neighbor that (for some ) that is not adjacent to , see the left side of Figure ?? .  INSERT FIGURE 9.14  Construct a new graph from as follows.  The vertex set of is the same as the one of ,   The edge set of is obtained from by deleting the two edges and adding the two edges (see the right side of Figure ?? ):   At this point, the key observation is the degrees sequence of is the same as the degree sequence of . In the graph , the number of neighbors of that are in the set is strictly larger than the corresponding number in . By continuing the above procedure, we will end up with a graph that has the same degree sequence as and where the vertex is adjacent to each of the vertices in the set . In that situation, we can proceed as in the first half of this proof and conclude that is graphic. This finishes the proof.  "
},
{
  "id": "sec-9-1-DegreesIsomorphism-66",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-66",
  "type": "Example",
  "number": "9.1.36",
  "title": "",
  "body": "  Consider the sequence . We have that and for . By Theorem , is graphic if and only if is graphic.  In order to apply Theorem , we have to use a non-increasing sequence. Note that as ordered -tuples , but is graphic if and only if is graphic.  By Theorem , is graphic if and only if is graphic.  INSERT FIGURE 9.15  The sequence is graphic as it is the degree sequence of two disjoint edges or complete graphs , see Figure ?? . Working our way backwards, this means that is also graphic. Note that is the degree sequence of the path and also of the disjoint union of and .   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-67",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-67",
  "type": "Example",
  "number": "9.1.37",
  "title": "",
  "body": "  Consider the sequence . The first test to check if it is graphic is to see if the sum of the entries is even. In this case, which is odd. Therefore, by Prop , the sequence is not graphic.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-68",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-68",
  "type": "Example",
  "number": "9.1.38",
  "title": "",
  "body": "  Consider the sequence . The sum of these entries is even, but that does not imply that the sequence is graphic. We have to use the Havel-Hakimi Theorem :   Note that there are several graphs with degree sequence , see Figure ?? . We leave it as an exercise to the reader to show that these are the only graphs with degree sequence .  INSERT FIGURE 9.16  Based on the previous arguments, we deduce that is graphic. See Figure ?? for one graph with this degree sequence. We leave it as an exercise for the reader to figure if there are other graphs with this degree sequence.  INSERT FIGURE 9.17   "
},
{
  "id": "prop-feld_avg_friends",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#prop-feld_avg_friends",
  "type": "Proposition",
  "number": "9.1.39",
  "title": "",
  "body": "  If is a graph, then    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-76",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-76",
  "type": "Example",
  "number": "9.1.40",
  "title": "",
  "body": "  The graph in the Figure ?? is one of the examples considered by Feld in his paper.  INSERT FIGURE 9.18  In the table below, we compute the degree and the mean degrees of the neighbors of the vertices , for .                          1  4  3  2  1  4  3  2     4  2.75  10\/3  2  2  3  10\/3  3.5     The values of the degrees from the second row of the table above can be seen easily from Figure ?? .  For the values of , , in the last row of the table above, we have to do some computations.  The vertex has exactly one neighbor which has degree . Hence, . Observe that .  The neighbors of are and their degrees are , respectively. Therefore, Note that in this case .  Similarly, the neighbors of are and their degrees are , respectively. Hence, Also, .  For the graph in Figure ?? , the average degree is the average of the first row in the table below: The average of the average degrees of the neighbors is the average of the second row in the table below:   Therefore, the inequality is true for this graph.   "
},
{
  "id": "exa-feld2",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#exa-feld2",
  "type": "Example",
  "number": "9.1.41",
  "title": "",
  "body": "  Consider the graph in Figure ?? . We write below the values of and for .                                    In this situation, the average degree is while the average of the values in the last row is Hence, inequality is true for this graph as well.  Before we proceed to the proof of , we inspect the above expressions in more detail. First, we rewrite the sum of the degrees as in the proof of the Handshaking Lemma: Also,   Note that for any positive numbers and , we have that To see why this is true, let us calculate the difference between the left hand-side and the right hand-side above: Because and are positive, must be positive. As the square of every real number is non-negative, . Hence, and this proves that .  Applying this inequality to all the pairs of vertices with and adjacent, we get that Therefore,    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-78",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-78",
  "type": "Example",
  "number": "9.1.42",
  "title": "",
  "body": "  If is a -regular graph for some , then for any vertex . Therefore, holds with equality in this case.   "
},
{
  "id": "sec-9-1-DegreesIsomorphism-80",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-80",
  "type": "Proof",
  "number": "9.1.6",
  "title": "Prop. Proposition 9.1.39.",
  "body": " Prop.  Let be a graph. The inequality is equivalent to the inequality below: From the previous examples, we know that it is not true that for any vertex so we have to try another way.  It is useful to unpack and understand as follows: As before, for any edge , . Hence, Thus, as claimed.  "
},
{
  "id": "sec-9-1-DegreesIsomorphism-82",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-82",
  "type": "Definition",
  "number": "9.1.43",
  "title": "",
  "body": "  Let be a graph. The adjacency matrix of is the square matrix whose rows and columns correspond to the set of vertices and where for any , the -th entry of is defined as    "
},
{
  "id": "sec-9-1-DegreesIsomorphism-84",
  "level": "2",
  "url": "sec-9-1-DegreesIsomorphism.html#sec-9-1-DegreesIsomorphism-84",
  "type": "Proposition",
  "number": "9.1.44",
  "title": "",
  "body": "  Let be a graph. If is a natural number, then for any vertices , the number of walks of length between and equals .   "
},
{
  "id": "sec-9-2-WalksPathDiam",
  "level": "1",
  "url": "sec-9-2-WalksPathDiam.html",
  "type": "Section",
  "number": "9.2",
  "title": "Walks, Paths and Diameter",
  "body": " Walks, Paths and Diameter  The Erdős and Bacon number problems involve the notion of graph distance which we define now formally.    Let be a graph. For and , a walk from to or a -walk is an ordered sequence of vertices: where is adjacent to for every .  The number is called the length of this -walk.    While any two consecutive vertices in the walk are distinct as they are the endpoints of an edge, note all the vertices do not need to be distinct.  "
},
{
  "id": "sec-9-2-WalksPathDiam-3",
  "level": "2",
  "url": "sec-9-2-WalksPathDiam.html#sec-9-2-WalksPathDiam-3",
  "type": "Definition",
  "number": "9.2.1",
  "title": "",
  "body": "  Let be a graph. For and , a walk from to or a -walk is an ordered sequence of vertices: where is adjacent to for every .  The number is called the length of this -walk.   "
},
{
  "id": "sec-9-3-Bipartite",
  "level": "1",
  "url": "sec-9-3-Bipartite.html",
  "type": "Section",
  "number": "9.3",
  "title": "Bipartite Graphs",
  "body": " Bipartite Graphs  Text of section.  "
},
{
  "id": "sec-9-4-Trees",
  "level": "1",
  "url": "sec-9-4-Trees.html",
  "type": "Section",
  "number": "9.4",
  "title": "Trees",
  "body": " Trees  Text of section.  "
},
{
  "id": "sec-9-5-GraphColor",
  "level": "1",
  "url": "sec-9-5-GraphColor.html",
  "type": "Section",
  "number": "9.5",
  "title": "Graph Coloring",
  "body": " Graph Coloring  Text of section.  "
},
{
  "id": "sec-9-6-Ramsey",
  "level": "1",
  "url": "sec-9-6-Ramsey.html",
  "type": "Section",
  "number": "9.6",
  "title": "Ramsey Theory",
  "body": " Ramsey Theory  Text of section.  "
},
{
  "id": "sec-9-7-Planar",
  "level": "1",
  "url": "sec-9-7-Planar.html",
  "type": "Section",
  "number": "9.7",
  "title": "Planar Graphs",
  "body": " Planar Graphs  Text of section.  "
},
{
  "id": "backmatter-2",
  "level": "1",
  "url": "backmatter-2.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": " This book was authored in PreTeXt .  "
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
