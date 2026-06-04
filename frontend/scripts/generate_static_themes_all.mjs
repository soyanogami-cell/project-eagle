import { fork } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 16 specialized SEO static generators to run
const THEME_GENERATORS = [
  'generate_static_convenience.mjs',
  'generate_static_slang.mjs',
  'generate_static_keigo.mjs',
  'generate_static_onomato.mjs',
  'generate_static_ryokan.mjs',
  'generate_static_anime.mjs',
  'generate_static_medical.mjs',
  'generate_static_festivals.mjs',
  'generate_static_dietary.mjs',
  'generate_static_food.mjs',
  'generate_static_otaku.mjs',
  'generate_static_culture.mjs',
  'generate_static_transit.mjs',
  'generate_static_shopping.mjs',
  'generate_static_travel.mjs',
  'generate_static_kaomoji_dictionary.mjs',
  'generate_static_dining.mjs',
  'generate_static_drinks.mjs',
  'generate_static_gaming.mjs',
  'generate_static_hotel.mjs',
  'generate_static_shrine.mjs',
  'generate_static_train.mjs',
  'generate_static_trash.mjs',
  'generate_static_onsen.mjs',
  'generate_static_hanami.mjs',
  'generate_static_emergency.mjs',
  'generate_static_ramen.mjs',
  'generate_static_taxi.mjs',
  'generate_static_izakaya.mjs',
  'generate_static_tea.mjs',
  'generate_static_depachika.mjs',
  'generate_static_unique_hotel.mjs',
  'generate_static_pachinko.mjs',
  'generate_static_themepark.mjs',
  'generate_static_nomad.mjs',
  'generate_static_drugstore.mjs',
  'generate_static_goshuin.mjs',
  'generate_static_hotsnack.mjs',
  'generate_static_sushi.mjs',
  'generate_static_castle.mjs',
  'generate_static_cashless.mjs',
  'generate_static_greentea.mjs',
  'generate_static_garden.mjs',
  'generate_static_shinkansen.mjs',
  'generate_static_shogi.mjs',
  'generate_static_samurai.mjs',
  'generate_static_sumo.mjs',
  'generate_static_geisha.mjs',
  'generate_static_kabuki.mjs',
  'generate_static_zen.mjs',
  'generate_static_kimono.mjs',
  'generate_static_rakugo.mjs',
  'generate_static_sake.mjs',
  'generate_static_wagashi.mjs',
  'generate_static_bento.mjs',
  'generate_static_crafts.mjs',
  'generate_static_mtfuji.mjs',
  'generate_static_hashi.mjs',
  'generate_static_bonsai.mjs',
  'generate_static_origami.mjs',
  'generate_static_shodo.mjs',
  'generate_static_ukiyoe.mjs',
  'generate_static_ninja.mjs',
  'generate_static_temple.mjs',
  'generate_static_kaiseki.mjs',
  'generate_static_karesansui.mjs',
  'generate_static_katana.mjs',
  'generate_static_shrine_etiquette.mjs',
  'generate_static_otoshi.mjs',
  'generate_static_matcha.mjs',
  'generate_static_takoyaki.mjs',
  'generate_static_okonomiyaki.mjs',
  'generate_static_vending_machine.mjs',
  'generate_static_yakitori.mjs',
  'generate_static_gaming_custom.mjs',
  'generate_static_sento.mjs',
  'generate_static_mikoshi.mjs',
  'generate_static_stationery.mjs',
  'generate_static_dagashi.mjs',
  'generate_static_curry.mjs',
  'generate_static_tempura.mjs',
  'generate_static_wagyu.mjs',
  'generate_static_tatami.mjs',
  'generate_static_udon.mjs',
  'generate_static_ekiben.mjs',
  'generate_static_kendama.mjs',
  'generate_static_matcha_cafe.mjs',
  'generate_static_sampuru.mjs',
  'generate_static_cefr.mjs',
  'generate_static_vs.mjs',
  'generate_static_reverse_vocab.mjs',
  'generate_static_multilingual.mjs',
  'generate_static_american_premium.mjs',
  'generate_static_american_comparison.mjs',
  'generate_static_american_grammar_vs.mjs',
  'generate_static_american_kanji_homophones.mjs',
  'generate_static_american_katakana.mjs',
  'generate_static_american_keigo_transform.mjs',
  'generate_static_american_nuances.mjs',
  'generate_static_american_onomato.mjs',
  'generate_static_american_quad_quint.mjs',
  'generate_static_american_triple.mjs',
  'generate_static_british_premium.mjs'
];

async function runGenerator(scriptName) {
  return new Promise((resolve, reject) => {
    const scriptPath = path.resolve(__dirname, scriptName);
    console.log(`\n⏳ [Executing] Run theme generator: ${scriptName}...`);
    
    // Spawn script in a separate Node process for isolation and stability
    const child = fork(scriptPath, [], { stdio: 'inherit' });
    
    child.on('close', (code) => {
      if (code === 0) {
        console.log(`✅ [Success] Theme generator completed: ${scriptName}`);
        resolve();
      } else {
        console.error(`❌ [Failure] Theme generator failed with exit code ${code}: ${scriptName}`);
        // Resolve anyway to continue with other generators (fault tolerance)
        resolve();
      }
    });
    
    child.on('error', (err) => {
      console.error(`💥 [Error] Occurred in process for ${scriptName}:`, err);
      resolve();
    });
  });
}

async function main() {
  console.log('🦅 ==================================================== 🦅');
  console.log('🦅     PROJECT EAGLE - BATCH THEME SEO GENERATION       🦅');
  console.log('🦅 ==================================================== 🦅');
  console.log(`Total specialized themes to generate: ${THEME_GENERATORS.length}\n`);

  const startTime = Date.now();
  
  for (let i = 0; i < THEME_GENERATORS.length; i++) {
    const generator = THEME_GENERATORS[i];
    console.log(`📊 [Progress] (${i + 1}/${THEME_GENERATORS.length}) - Starting ${generator}...`);
    await runGenerator(generator);
  }

  const duration = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n🦅 ==================================================== 🦅');
  console.log(`🎉 [COMPLETED] All theme SEO pages generated in ${duration}s!`);
  console.log('🦅 ==================================================== 🦅');
}

main().catch(err => {
  console.error('Fatal error in theme master generator:', err);
  process.exit(1);
});
