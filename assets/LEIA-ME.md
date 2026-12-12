# Arte do Camp Temptation: onde colocar cada arquivo

Coloque cada arquivo na pasta e com o nome exatos abaixo. Não precisa mexer no código: o jogo carrega o arquivo se ele existir e, se não existir, mostra o placeholder. Dá para adicionar aos poucos. ✅ = já incluído.

Os nomes diferenciam maiúsculas e minúsculas e não levam acento. Para usar outra extensão, mude o objeto `ART` no topo do `story.js`.

## Cenários: `assets/bg/<nome>.jpg`
1920×1080 (16:9).
- `assets/bg/road.jpg`: estrada de terra ao entardecer, vista da van, com a placa do retiro ✅
- `assets/bg/lobby.jpg`: recepção de madeira com balcão ✅
- `assets/bg/trail.jpg`: trilha na mata ao fim da tarde ✅
- `assets/bg/lake.jpg`: lago com píer ao pôr do sol ✅
- `assets/bg/lounge.jpg`: lounge/bar cheio à noite ✅
- `assets/bg/cabin.jpg`: interior do chalé 7 à noite ✅
- `assets/bg/fire.jpg`: fogueira pequena no mirante ✅
- `assets/bg/dock.jpg`: píer à noite com céu estrelado ✅
- `assets/bg/office.jpg`: escritório da administração à noite, luz de vela ✅
- `assets/bg/bar.jpg`: bar vazio depois de fechar, cadeiras viradas ✅
- `assets/bg/cabin_day.jpg`: interior do chalé 7 de manhã, luz pela janela ✅
- `assets/bg/manor.jpg`: fachada do casarão principal de dia, com a figueira ✅
- `assets/bg/forest_mist.jpg`: mata fechada com neblina ao amanhecer ✅
- `assets/bg/stones.jpg`: clareira com círculo de 13 pedras antigas com musgo ✅
- `assets/bg/dining.jpg`: refeitório rústico de manhã, mesas compridas ✅
- `assets/bg/wall.jpg`: parede de rocha para escalada, de dia ✅
- `assets/bg/archive.jpg`: depósito empoeirado com caixas e fichários antigos ✅
- `assets/bg/bar_day.jpg`: o lounge de dia, fechado, luz entrando ✅
- `assets/bg/bonfire.jpg`: fogueira grande da Noite das Lendas, troncos em roda ✅
- `assets/bg/shore_night.jpg`: margem lamacenta do lago à noite, com lanternas ✅
- `assets/bg/cabin13.jpg`: ruína de chalé queimado no meio da mata, à noite ✅

## Personagens: `assets/chars/<personagem>/<expressao>.png`
PNG com fundo transparente, cerca de 550×940 ou maior, com a base alinhada ao pé da tela. A `neutro` é obrigatória: quando uma expressão não existe, o jogo usa a neutro. O `avatar.png` é o ícone do celular (256×256).
- **Valentina Rocha** (`assets/chars/val/`): `neutro.png` ✅, `feliz.png` ✅, `concentrada.png` ✅, `avatar.png` ✅
- **Isabela Moreau** (`assets/chars/isa/`): `neutro.png` ✅, `sorriso.png` ✅, `seria.png` ✅, `avatar.png` ✅
- **Luna Sato** (`assets/chars/luna/`): `neutro.png` ✅, `fotografando.png` ✅, `timida.png` ✅, `avatar.png` ✅
- **Helena Vasconcelos** (`assets/chars/hel/`): `neutro.png` ✅, `oculos.png` ✅, `sorriso.png` ✅, `avatar.png` ✅
- **Camila Torres** (`assets/chars/cam/`): `neutro.png` ✅, `oculos.png` ✅, `sorriso.png` ✅, `avatar.png` ✅
- **Marina Duarte** (`assets/chars/mar/`): `neutro.png` ✅, `servindo.png` ✅, `feliz.png` ✅, `avatar.png` ✅

Para usar uma expressão numa fala, adicione `expr: "nome"` ao nó do roteiro.

## Fotos do celular: `assets/photos/<id>.jpg`
Cerca de 1080×1080.
- `assets/photos/p_val_peak.jpg`: Vista do Pico do Corvo (Val) ✅
- `assets/photos/p_luna_lake.jpg`: O lago às 17h48 (Luna) ✅
- `assets/photos/p_mar_drink.jpg`: Drink da casa: 'Serra' (Marina) ✅
- `assets/photos/p_isa_map.jpg`: Mapa do retiro (Isabela) ✅
- `assets/photos/p_luna_iara.jpg`: Lago, 6h12 (o que é aquilo?) (Luna) ✅
- `assets/photos/p_luna_portrait.jpg`: Autorretrato que você tirou (Luna) ✅
- `assets/photos/p_isa_register.jpg`: Registro de hóspedes, 1987 (Isabela) ✅
- `assets/photos/p_mar_cap.jpg`: O gorro vermelho (Marina) ✅
- `assets/photos/p_val_burn.jpg`: Marca queimada na rocha (Val) ✅
- `assets/photos/p_cam_tracks.jpg`: Pegadas na clareira (Camila) ✅

## Ilustrações de cena (CG): `assets/cg/<id>.jpg`
1920×1080. Aparecem em tela cheia no fim de cada cena especial e servem de miniatura na Galeria.
- `assets/cg/sc_val_fire.jpg`: Fogueira no mirante ✅
- `assets/cg/sc_luna_dock.jpg`: Estrelas no píer ✅
- `assets/cg/sc_mar_bar.jpg`: Depois do expediente ✅
- `assets/cg/sc_isa_office.jpg`: Vinho no escritório ✅
- `assets/cg/x_val.jpg`: Cena +18 — Val
- `assets/cg/x_luna.jpg`: Cena +18 — Luna
- `assets/cg/x_mar.jpg`: Cena +18 — Marina
- `assets/cg/x_hel.jpg`: Cena +18 — Helena
- `assets/cg/x_cam.jpg`: Cena +18 — Camila
- `assets/cg/x_isa.jpg`: Cena +18 — Isabela
- `assets/cg/sc_d1_val.jpg`: Dia 1 · Joelho e estrelas ✅
- `assets/cg/sc_d1_luna.jpg`: Dia 1 · Revelação no escuro ✅
- `assets/cg/sc_d1_isa.jpg`: Dia 1 · O nome no registro ✅
- `assets/cg/sc_d1_mar.jpg`: Dia 1 · Uma dose para o Saci ✅
- `assets/cg/sc_d1_hel.jpg`: Dia 1 · A varanda da diretora ✅
- `assets/cg/sc_d1_cam.jpg`: Dia 1 · Ronda noturna ✅
