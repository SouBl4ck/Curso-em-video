let num = [5,8,2,9,3]

num.push(1) //o javascript adiciona o conteudo desejado na ultima posição

num[6] = 7 //o Javascript cria mais um numero no indice mesmo que não exista e coloca o numero desejado

num.sort() //usa-se para colocar os elementos em ordem crescrente dentro do vetor

console.log(num)

console.log(`nosso vetor é ${num}`)

console.log(`o vetor tem ${num.length} posiçoes`)

console.log(`o primeiro valor do vetor é ${num[0]}`)

let pos = num.indexOf(5)
if(pos == -1){
    console.log('O valor não foi encontrado!')
}else{
    console.log(`o valor ${num[pos]} esta na posição ${pos}`)
}


