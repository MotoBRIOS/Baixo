# BASS MASTER — Aprenda. Pratique. Toque.

Aplicativo original para aprender contrabaixo, em um único código web instalável (PWA): roda no navegador do PC e do celular, funciona offline após a primeira abertura, sem loja e sem servidor. Progresso salvo no aparelho (localStorage).

## Como rodar

### PC
Sirva a pasta com qualquer servidor local e abra no navegador:

```bash
cd bass-master
python3 -m http.server 8080
# abra http://localhost:8080
```

Em `localhost` o microfone do afinador/professor funciona.

### Celular
O microfone no celular exige **HTTPS**. Publique a pasta em qualquer hospedagem estática com HTTPS (ex.: GitHub Pages) e abra o link no Chrome/Safari. Depois use **Adicionar à tela inicial / Instalar app** para virar aplicativo. Sem HTTPS, tudo funciona menos o microfone (há referência sonora das cordas).

## Funcionalidades (etapa 1 + base das seguintes)
- Painel: nível, XP, meta diária, sequência de dias, minutos da semana, continuar de onde parou
- Afinador por microfone (autocorrelação), nota e cents, 4 e 5 cordas, referência sonora
- Braço interativo com notas, som sintetizado, escalas maior/menor/pentatônica e arpejos
- Aprender: os 9 módulos do projeto, exercício guiado e conclusão com XP
- Praticar: quiz de notas, coordenação 1-2-3-4, ritmo; pontuação salva
- Metrônomo: BPM, subdivisões, acento, contagem de entrada
- Músicas: grooves originais/domínio comum, tablatura sincronizada, 50/75/100%, loop
- Professor que escuta (base): compara nota tocada vs pedida, com limitação declarada
- Modo banda (base): rock/blues/funk/reggae, BPM e tonalidade ajustáveis
- Progresso: histórico, precisão, metas
- PWA: manifest, service worker offline, responsivo

## Roadmap (etapas do PDF)
1. ✅ MVP: painel, afinador, braço, curso básico, exercícios, metrônomo
2. 🟡 Estudo de músicas: tablatura sincronizada, velocidade e loop (base pronta; ampliar biblioteca licenciada)
3. 🟡 Professor auditivo: detecção e feedback (base pronta; avaliar ritmo e precisão fina)
4. 🟡 Modo banda e personalização: bases por estilo (base pronta; gravação e relatórios depois)
5. ⬜ Expansão: mais níveis, afinações, comunidade, premium — após validação com alunos

## Limitações honestas
- Microfone no celular exige HTTPS; detecção sofre com ruído/distorção/outros instrumentos — é estimativa.
- Sons são sintetizados (Web Audio), não gravações.
- Catálogo só com conteúdo original/domínio comum; tablatura comercial exige licença.
- Progresso fica no aparelho, sem conta nem sincronização nesta versão.
