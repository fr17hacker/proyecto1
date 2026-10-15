def numero_mayor(lista):
    numeros = []

    for elemento in lista:
        if isinstance(elemento, (int, float)):
            numeros.append(elemento)

    if len(numeros) == 0:
        return "No hay números en la lista"

    mayor = numeros[0]

    for numero in numeros:
        if numero > mayor:
            mayor = numero

    return mayor



def bucle_error():
    while True:
        try:
            break
        except ValueError:
            print("escoje un nimero o un operador valido")
            
resultado = bucle_error()
print(resultado) 

salir = False 
while salir == False:
    resultado = bucle_error()
    print(resultado)


def agregar(list):
    numero = int(input("cual numero quieres agregar: "))
    list.append[numero]
    print(list)

lista = [1,2,3,4]
agregar(lista)