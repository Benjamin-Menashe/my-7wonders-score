with open(r'c:\Users\user\Documents\7Wonders\wonderscore\src\data\cards.ts') as f:
    text = f.read()

import re
leaders = re.findall(r'\{"name":"([^"]+)","age":0,"counts":\[1\],"type":"leader"\}', text)
print('Total leaders:', len(leaders))

user_verified = ['Alexander', 'Amytis', 'Bilkis', 'Caesar', 'Cleopatra', 'Croesus', 'Diocletian', 'Enheduanna', 'Euclid', 'Gorgo', 'Hannibal', 'Hatshepsut', 'Imhotep', 'Maecenas', 'Midas', 'Nefertiti', 'Nero', 'Nitocris', 'Octavia', 'Ptolemy', 'Pythagoras', 'Ramses', 'Sappho', 'Solomon', 'Telesilla', 'Tomyris', 'Vitruvius', 'Xenophon', 'Zenobia', 'Agrippina', 'Caligula', 'Berenice', 'Cynisca', 'Aspasia', 'Makeda', 'Aganice']

user_needs_icon = ['Aristotle', 'Archimedes', 'Darius', 'Hammurabi', 'Hiram', 'Hypatia', 'Justinian', 'Leonidas', 'Nebuchadnezzar', 'Pericles', 'Phidias', 'Phryne', 'Plato', 'Praxiteles', 'Theano', 'Varro', 'Arsinoe', 'Cornelia', 'Euryptyle']

accounted_for = set(user_verified) | set(user_needs_icon)
print('Accounted for leaders:', len(accounted_for))
missing = set(leaders) - accounted_for
print('Any leader not in either list?', missing)
