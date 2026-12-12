# Arte do Camp Temptation: onde colocar cada arquivo

Coloque cada arquivo na pasta e com o nome exatos abaixo. Não precisa mexer no código: o jogo carrega o arquivo se ele existir e, se não existir, mostra o placeholder. Dá para adicionar aos poucos.

Os nomes diferenciam maiúsculas e minúsculas e não levam acento. Para usar outra extensão (.png no lugar de .jpg, por exemplo), mude o objeto `ART` no topo do `story.js`.

## Cenários: `assets/bg/<nome>.jpg`
Tamanho recomendado: 1920×1080 (16:9).
- `assets/bg/road.jpg`
- `assets/bg/lobby.jpg`
- `assets/bg/trail.jpg`
- `assets/bg/lake.jpg`
- `assets/bg/lounge.jpg`
- `assets/bg/cabin.jpg`
- `assets/bg/fire.jpg`
- `assets/bg/dock.jpg`
- `assets/bg/office.jpg`
- `assets/bg/bar.jpg`

## Personagens: `assets/chars/<personagem>/<expressao>.png`
PNG com fundo transparente, de corpo inteiro ou da cintura para cima, com cerca de 1000×1600 e a base da imagem alinhada ao pé da tela. A expressão `neutro` é obrigatória: quando uma expressão não existe, o jogo usa a neutro no lugar. O `avatar.png` é o ícone quadrado do celular (cerca de 256×256).
- **Valentina Rocha** (`assets/chars/val/`): `neutro.png`, `concentrada.png`, `feliz.png`, `avatar.png` ✅ já incluídos
- **Isabela Moreau** (`assets/chars/isa/`): `neutro.png`, `seria.png`, `sorriso.png`, `avatar.png` ✅ já incluídos
- **Luna Sato** (`assets/chars/luna/`): `neutro.png`, `timida.png`, `fotografando.png`, `avatar.png` ✅ já incluídos
- **Helena Vasconcelos** (`assets/chars/hel/`): `neutro.png`, `sorriso.png`, `oculos.png`, `avatar.png` ✅ já incluídos
- **Camila Torres** (`assets/chars/cam/`): `neutro.png`, `sorriso.png`, `oculos.png`, `avatar.png` ✅ já incluídos
- **Marina Duarte** (`assets/chars/mar/`): `neutro.png`, `servindo.png`, `feliz.png`, `avatar.png` ✅ já incluídos

Para usar uma expressão nova numa fala, adicione `expr: "nome"` ao nó no `story.js`.

## Fotos do celular: `assets/photos/<id>.jpg`
Quadradas ou verticais, cerca de 1080×1080.
- `assets/photos/p_val_peak.jpg`: Vista do Pico do Corvo (Val)
- `assets/photos/p_luna_lake.jpg`: O lago às 17h48 (Luna)
- `assets/photos/p_mar_drink.jpg`: Drink da casa: 'Serra' (Marina)
- `assets/photos/p_isa_map.jpg`: Mapa do retiro (Isabela)

## Ilustrações de cena (CG): `assets/cg/<id>.jpg`
1920×1080. Aparecem em tela cheia no nó que tem `cg` e servem de miniatura na Galeria (borradas enquanto a cena está bloqueada).
- `assets/cg/sc_val_fire.jpg`: Fogueira no mirante
- `assets/cg/sc_luna_dock.jpg`: Estrelas no píer
- `assets/cg/sc_mar_bar.jpg`: Depois do expediente
- `assets/cg/sc_isa_office.jpg`: Vinho no escritório
- `assets/cg/x_val.jpg`: Cena +18 — Val
- `assets/cg/x_luna.jpg`: Cena +18 — Luna
- `assets/cg/x_mar.jpg`: Cena +18 — Marina
- `assets/cg/x_hel.jpg`: Cena +18 — Helena
- `assets/cg/x_cam.jpg`: Cena +18 — Camila
- `assets/cg/x_isa.jpg`: Cena +18 — Isabela

## Personagem nova ou cena nova
Siga o mesmo padrão: crie a pasta `assets/chars/<chave>/` e o registro em `CHARACTERS`, ou o nó com `cg` no `SCRIPT` e a entrada em `SCENES`.
