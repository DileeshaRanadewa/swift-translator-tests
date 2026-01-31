const { test, expect } = require('@playwright/test');

test.setTimeout(60000);

const CONFIG = {
  url: 'https://www.swifttranslator.com/',
  timeouts: {
    pageLoad: 2000,
    afterClear: 1000,
    translation: 3000,
    betweenTests: 2000
  },
  selectors: {
    inputField: 'Input Your Singlish Text Here.',
    outputContainer: 'div.w-full.h-80.p-3.rounded-lg.ring-1.ring-slate-300.whitespace-pre-wrap'
  }
};

const TEST_DATA = {

  positive: [
    {
      tcId: 'Pos_Fun_0001',
      name: 'Convert a simple sentence',
      input: 'mama office yanne.',
      expected: 'මම office යන්නෙ.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0002',
      name: 'Convert a compound sentence with future plan',
      input: 'api gedhara innava saha heta trip ekak yanna plan karanavaa',
      expected: 'අපි ගෙදර ඉන්නව සහ හෙට trip එකක් යන්න plan කරනවා',
      category: 'Mixed Singlish + English',
      grammar: 'Compound sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0003',
      name: 'Convert a conditional sentence',
      input: 'oyaa call karoth mama enne.',
      expected: 'ඔයා call කරොත් මම එන්නෙ.',
      category: 'Mixed Singlish + English',
      grammar: 'Conditional sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0004',
      name: 'Convert an interrogative request sentence',
      input: 'oyaa mee vaeda hariyatama karanna dhannavadha?',
      expected: 'ඔයා මේ වැඩ හරියටම කරන්න දන්නවද?',
      category: 'Daily language usage',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0005',
      name: 'Convert a polite imperative sentence',
      input: 'karunaakarala poddak meheta enna.',
      expected: 'කරුනාකරල පොඩ්ඩක් මෙහෙට එන්න.',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0006',
      name: 'Convert a positive present tense sentence',
      input: 'mama mee vaeda hariyata karanavaa.',
      expected:'මම මේ වැඩ හරියට කරනවා.',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0007',
      name: 'Convert a negative future-related sentence',
      input: 'mata heta oyalaa ekka panthi yanna enna venne naee.',
      expected: 'මට හෙට ඔයලා එක්ක පන්ති යන්න එන්න වෙන්නෙ නෑ.',
      category: 'Daily language usage',
      grammar: 'Negation (negative form)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0008',
      name: 'Convert a common greeting',
      input: 'suba dhavasak !',
      expected: 'සුබ දවසක් !',
      category: 'Greeting / request / response',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0009',
      name: 'Convert a polite request sentence',
      input: 'oyaata kaeema ekak genath dhenna puluvandha?',
      expected: 'ඔයාට කෑම එකක් ගෙනත් දෙන්න පුලුවන්ද?',
      category: 'Greeting / request / response',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0010',
      name: 'Convert a response sentence',
      input: 'hari, mama oyaata genath dhennam.',
      expected: 'හරි, මම ඔයාට ගෙනත් දෙන්නම්.',
      category: 'Greeting / request / response',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0011',
      name: 'Convert a polite imperative request',
      input: 'karuNaakara eeka mata genath dhenna.',
      expected: 'කරුණාකර ඒක මට ගෙනත් දෙන්න.',
      category: 'Greeting / request / response',
      grammar: 'Imperative (command)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0012',
      name: 'Convert an informal response sentence',
      input: 'hari ban, balamu.',
      expected: 'හරි බන්, බලමු.',
      category: 'Slang / informal language',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0013',
      name: 'Convert a daily expression sentence',
      input: 'mata tikak amaaruyi vagea.',
      expected: 'මට ටිකක් අමාරුයි වගේ.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0014',
      name: 'Convert an emotional expression sentence',
      input: 'mata uNa vagee hithenavaa.',
      expected: 'මට උණ වගේ හිතෙනවා.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0015',
      name: 'Convert a need/request expression',
      input: 'mata poddak velaava oona meeka karaganna.',
      expected: 'මට පොඩ්ඩක් වෙලාව ඕන මේක කරගන්න.',
      category: 'Daily language usage',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0016',
      name: 'Convert a future tense sentence',
      input: 'api heta aluth gedharakata yanavaa.',
      expected: 'අපි හෙට අලුත් ගෙදරකට යනවා.',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0017',
      name: 'Convert a technical request with English abbreviations',
      input: 'WIFI connect karaganna oyagee campus ekee ID eka dhenna puluvandha?',
      expected: 'WIFI connect කරගන්න ඔයගේ campus එකේ ID එක දෙන්න පුලුවන්ද?',
      category: 'Mixed Singlish + English',
      grammar: 'Interrogative (question)',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0018',
      name: 'Convert repeated word expression',
      input: 'hari hari lassanayi',
      expected: 'හරි හරි ලස්සනයි',
      category: 'Word combination / phrase pattern',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0019',
      name: 'Convert a past tense sentence',
      input: 'api iiye pansal giyaa',
      expected: 'අපි ඊයෙ පන්සල් ගියා',
      category: 'Daily language usage',
      grammar: 'Past tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0020',
      name: 'Convert a future tense sentence',
      input: 'mama iilaga maasayee rata yanavaa',
      expected: 'මම ඊලග මාසයේ රට යනවා',
      category: 'Daily language usage',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0021',
      name: 'Convert a simple present tense sentence',
      input: 'mama vaahanaya padhavana gaman inne',
      expected: 'මම වාහනය පදවන ගමන් ඉන්නේ',
      category: 'Daily language usage',
      grammar: 'Present tense',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0022',
      name: 'Convert a plural pronoun sentence',
      input: 'oyaalaa adha gedhara enna',
      expected: 'ඔයාලා අද ගෙදර එන්න',
      category: 'Daily language usage',
      grammar: 'Pronoun variation (plural)',
      length: 'S'
    },
    {
      tcId: 'Pos_Fun_0023',
      name: 'Convert a sentence with English professional terms',
      input: 'magee job ekata CV ekak email karaa company ekakata',
      expected: 'මගේ job එකට CV එකක් email කරා company එකකට',
      category: 'Mixed Singlish + English',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Pos_Fun_0024',
      name: 'Convert a complex sentence with emotional context',
      input: 'eeken mata reply ekak eyi kiyala maQQ balan innava.mokadha eka mata godak vatinavaa mee velaavee',
      expected: 'ඒකෙන් මට reply එකක් එයි කියල මං බලන් ඉන්නව.මොකද එක මට ගොඩක් වටිනවා මේ වෙලාවේ',
      category: 'Daily language usage',
      grammar: 'Complex sentence',
      length: 'M'
    }
  ],

  negative: [
    {
      tcId: 'Neg_Fun_0001',
      name: 'Joined words cause incorrect conversion',
      input: 'matahetagedharayannabaeevagee',
      expected: 'මට හෙට ගෙදර යන්න බෑ වගේ',
      category: 'Formatting (spaces)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0002',
      name: 'Missing word separation of the sentence',
      input: 'mamapanthiyannahadhannee',
      expected: 'මම පන්ති යන්න හදන්නේ',
      category: 'Formatting (spaces)',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0003',
      name: 'Excessive spaces affect sentence normalization',
      input: 'mata         adha       gedhara      yanna    venanee     naee',
      expected: 'මට අද ගෙදර යන්න වෙනනේ නෑ ',
      category: 'Formatting (spaces)',
      grammar: 'Simple sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0004',
      name: 'Excessive punctuation affects output accuracy',
      input: 'oyaata apen suBha paethum!!!!',
      expected: 'ඔයාට අපෙන් සුභ පැතුම්!',
      category: 'Formatting (punctuation)',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0005',
      name: 'Line breaks cause incorrect sentence formatting',
      input: 'mama kadeeta yananee \noyaa enavanam kiyanna.',
      expected: 'මම කඩේට යනනේ, ඔයා එනවනන් කියන්න.',
      category: 'Formatting (line breaks)',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0006',
      name: 'Currency and numbers are inconsistently formatted',
      input: 'mata Rs.1000 k ganna puluvandha?',
      expected: 'මට රු.1000 ක් ගන්න පුලුවන්ද?',
      category: 'Numbers / currency',
      grammar: 'Interrogative (question)',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0007',
      name: 'Date formats are not handled consistently',
      input: 'mama 01/02/2026 gedhara enavaa',
      expected: 'මම  01  /  02  /  2026  ගෙදර එනවා',
      category: 'Date / time formats',
      grammar: 'Simple sentence',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0008',
      name: 'Missing spacing with embedded numbers',
      input: 'mama2026jobekakhoyanavaamokadhanaethaththanmatajivathvennaaaamaaruyi',
      expected: 'මම  2026  job  එකක්  හොයනවා  මොකද  නැතත්තන් මට ජිවත්වෙන්න  ආමාරුයි',
      category: 'Formatting (spaces)',
      grammar: 'Complex sentence',
      length: 'M'
    },
    {
      tcId: 'Neg_Fun_0009',
      name: 'Inconsistent casing causes partial English words',
      input: 'mama PoLata GIHIN eNNaM',
      expected: 'මම පොළට ගිහින් එන්නම්',
      category: 'Mixed Singlish + English',
      grammar: 'Future tense',
      length: 'S'
    },
    {
      tcId: 'Neg_Fun_0010',
      name: 'Special characters are not handled correctly',
      input: 'api iiyee gedharata @@balu paetiyek genaavaa##',
      expected: 'අපි ඊයේ ගෙදරට බලු පැටියෙක් ගෙනාවා ',
      category: 'Typographical error handling',
      grammar: 'Compound sentence',
      length: 'M'
    }
  ],

  ui: {
    tcId: 'Pos_UI_0001',
    name: 'Clear button resets both input and output fields',
    input: 'magee nama kamalaa',
    expected: 'Both Singlish input and Sinhala output fields are cleared',
    category: 'UI interaction handling',
    grammar: 'Button functionality',
    length: 'S'
  }
};

class TranslatorPage {
  constructor(page) {
    this.page = page;
  }

  async navigateToSite() {
    await this.page.goto(CONFIG.url);
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(CONFIG.timeouts.pageLoad);
  }

  async getInputField() {
    return this.page.getByRole('textbox', { name: CONFIG.selectors.inputField });
  }

  async getOutputField() {
    return this.page
      .locator(CONFIG.selectors.outputContainer)
      .filter({ hasNot: this.page.locator('textarea') })
      .first();
  }

  async clearAndWait() {
    const input = await this.getInputField();
    await input.clear();
    await this.page.waitForTimeout(CONFIG.timeouts.afterClear);
  }

  async typeInput(text) {
    const input = await this.getInputField();
    await input.fill(text);
  }

  async waitForOutput() {
    const output = await this.getOutputField();

    await expect(output).toHaveText(/.+/, {
    timeout: 15000
    });
  }

  async getOutputText() {
    const output = await this.getOutputField();
    const text = await output.textContent();
    return text.trim();
  }

  async performTranslation(inputText) {
    await this.clearAndWait();
    await this.typeInput(inputText);
    await this.waitForOutput();
    return await this.getOutputText();
  }
}

const normalize = text =>
  text.replace(/\s+/g, ' ').trim();

test.describe('SwiftTranslator - Singlish to Sinhala Conversion Tests', () => {
  let translator;

  test.beforeEach(async ({ page }) => {
    translator = new TranslatorPage(page);
    await translator.navigateToSite();
  });

  test.describe('Positive Functional Tests', () => {
    for (const testCase of TEST_DATA.positive) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(normalize(actualOutput)).toContain(normalize(testCase.expected));
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('Negative Functional Tests', () => {
    for (const testCase of TEST_DATA.negative) {
      test(`${testCase.tcId} - ${testCase.name}`, async () => {
        const actualOutput = await translator.performTranslation(testCase.input);
        expect(normalize(actualOutput)).toContain(normalize(testCase.expected));
        await translator.page.waitForTimeout(CONFIG.timeouts.betweenTests);
      });
    }
  });

  test.describe('UI Functionality Tests', () => {
    test(`${TEST_DATA.ui.tcId} - ${TEST_DATA.ui.name}`, async ({ page }) => {
      const translator = new TranslatorPage(page);
      const input = await translator.getInputField();
      const output = await translator.getOutputField();

      await input.fill(TEST_DATA.ui.input);
      
      await translator.waitForOutput();
      
      await page.waitForTimeout(1500);
      
      const outputBeforeClear = (await output.textContent()).trim();
      expect(outputBeforeClear.length).toBeGreaterThan(0);
      
      await input.clear();
      await page.waitForTimeout(CONFIG.timeouts.afterClear);
      
      const inputValue = await input.inputValue();
      expect(inputValue).toBe('');
      
      const outputAfterClear = (await output.textContent()).trim();
      expect(outputAfterClear).toBe('');
      
    });
  });
});
