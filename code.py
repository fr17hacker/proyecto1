import random
import calendar



print('\nBIENVENUE A CE JEUX')
nom = input("\n quelle est ton nom: ")

while True:
    try:
        age = int(input("\n Quel est ton age: "))
        if 5 <= age <= 50:
            break
    except ValueError:
        print("Erreur: Il faut entrer un nombre.")

while True:
    try:
        annee = int(input("\n tu est ne dans quelle annee: "))
        if 1900 <= annee <= 2020:
            break
    except ValueError:
        print("Erreur: Il faut entrer un nombre.")

while True:
    try:
        mois = int(input("\ntu est ne dans quelle mois(1-12): "))
        if 1 <= mois <= 12:
            break
        else:
            print("Erreur: Le mois doit etre entre 1 et 12.")
    except ValueError:
        print("Erreur: Il faut entrer un nombre.")

while True:
    try:
        jour = int(input("dans quelle jour: "))
        if 1 <= jour <= 31:
            break
        else:
            print("Erreur: Le jour doit etre entre 1 et 31.")
    except ValueError:
        print("il faut entre un nombre")

print(f"\ndonc tu t'appelles {nom}, tu as {age} ans et tu es ne le {jour}/{mois}/{annee}")
print(calendar.month(annee, mois))

print("=====================================================")
print("= maintenant un petit jeux de pierre-papier-ciseaux =")
print("=====================================================")
print("\n les regle son simple quand tu gagne un jeux tu gagne un point et le contraire")

point = 0
choix = ['pierre', 'papier', 'ciseaux']

ganar = False

while not ganar:
    while True:
        humain = input("\nFait ton choix (pierre-papier-ciseaux): ").lower()
        if humain in choix:
            break
        print("Choix invalide (pierre, papier, ciseaux)")

    machine = random.choice(choix)
    print(f"La machine a choisi: {machine}")

    if machine == humain:
        print('tie')
    elif (machine == 'papier' and humain == 'ciseaux') or \
         (machine == 'pierre' and humain == 'papier') or \
         (machine == 'ciseaux' and humain == 'pierre'):
        point += 1
        print('Tres bien, +1')
        break
    else:
        point -= 1
        print('perdue')



print("\n maintenant passons aux math")
print("\n calcule mentale")

print("5+5 = ?")
while True:
    try:
        reponse = int(input("resultat: "))
        if reponse == 10:
            point += 1
            print("Bravo! C'est correct.")    
            break
        else:
            point -= 1
            print("Faux, essaie encore.")
    except ValueError:
        print("il faut donner une reponse")

print("8+7 = ?")
while True:
    try:
        repons = int(input("resultat: "))
        if repons == 15:
            print("Bravo! c'est correct.")
            break
        else:
            print("Faux, essaie encore.")
    except ValueError:
        print("il faut donner un reponse")

print("6/2 = ?")
while True:
    try:
        repon = int(input("resultat:"))
        if repon == 3:
            print("Bravo! c'est correct")
            break
        else:
            print("faux, essaie encore")
    except ValueError:
        print("il faut donner une reponse")

print("\n 10-3 = ?")
while True:
    try:
        repo = int(input("resultat:"))
        if repo == 7:
            print("Bravo! c'est correct")
            break
        else:
            print("Faux, essaie encore")
    except ValueError:
        print("il faut donner une reponse")

print("9*3 = ?")
while True:
    try:
        rep = int(input("resultat: "))
        if rep == 27:
            print("Bravo! c'est correct")
            break
        else:
            print("Faux, essaie encore")
    except ValueError:
        print("il faut donner une reponse")

print("\n Faisons un petit jeux")
print('Trouve le chiffre cache')

chiffre = random.randint(1, 9)
tentatives = 0

while True:
    try:
        choix_joueur = int(input("Devine le chiffre entre 1 et 9 : "))
        tentatives += 1
        if choix_joueur == chiffre:
            print(f"Bravo! Tu as trouvé le chiffre en {tentatives} tentatives.")
            break
        else:
            print("Échoué, essaie encore.")
    except ValueError:
        print("Erreur: Tu dois entrer un nombre.")

print("\nDis si le nombre est pair ou impair")
chiffres = random.randint(1, 100)
print(f"Le nombre est : {chiffres}")

while True:
    try:
        joueur = input("Quel est ton choix (pair/impair) : ").lower()
        if (chiffres % 2 == 0 and joueur == 'pair') or \
           (chiffres % 2 != 0 and joueur == 'impair'):
            print("Correct !")
            break
        else:
            print("Faux, essaie ancore.")
    except ValueError:
        print("Tu droit faire un choix")