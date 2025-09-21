// Debug script pro kontrolu logo stylů
// Spusťte v Developer Tools konzoli prohlížeče

// Kontrola logo elementu
const logoElement = document.querySelector('.logo');
const logoTextElement = document.querySelector('.logo-text');

if (logoElement) {
    console.log('=== LOGO ELEMENT STYLES ===');
    console.log('Logo element found:', logoElement);
    
    const logoStyles = window.getComputedStyle(logoElement);
    console.log('Logo computed styles:', logoStyles);
    
    console.log('=== KEY LOGO PROPERTIES ===');
    console.log('Font family:', logoStyles.fontFamily);
    console.log('Font size:', logoStyles.fontSize);
    console.log('Font weight:', logoStyles.fontWeight);
    console.log('Letter spacing:', logoStyles.letterSpacing);
    console.log('Line height:', logoStyles.lineHeight);
    console.log('Color:', logoStyles.color);
    console.log('Display:', logoStyles.display);
    
} else {
    console.error('Logo element (.logo) not found!');
}

if (logoTextElement) {
    console.log('\n=== LOGO TEXT ELEMENT STYLES ===');
    console.log('Logo text element found:', logoTextElement);
    
    const logoTextStyles = window.getComputedStyle(logoTextElement);
    console.log('Logo text computed styles:', logoTextStyles);
    
    console.log('=== KEY LOGO TEXT PROPERTIES ===');
    console.log('Font family:', logoTextStyles.fontFamily);
    console.log('Font size:', logoTextStyles.fontSize);
    console.log('Font weight:', logoTextStyles.fontWeight);
    console.log('Letter spacing:', logoTextStyles.letterSpacing);
    console.log('Line height:', logoTextStyles.lineHeight);
    console.log('Color:', logoTextStyles.color);
    console.log('White space:', logoTextStyles.whiteSpace);
    console.log('Text rendering:', logoTextStyles.textRendering);
    
    // Test letter-spacing specifically
    console.log('\n=== LETTER SPACING TEST ===');
    console.log('Current letter-spacing value:', logoTextStyles.letterSpacing);
    console.log('Expected: 2px');
    console.log('Match:', logoTextStyles.letterSpacing === '2px' ? '✅ CORRECT' : '❌ INCORRECT');
    
} else {
    console.error('Logo text element (.logo-text) not found!');
}

// Kontrola všech CSS pravidel pro logo
console.log('\n=== CSS RULES INSPECTION ===');
const styleSheets = Array.from(document.styleSheets);
styleSheets.forEach((sheet, index) => {
    try {
        const rules = Array.from(sheet.cssRules || sheet.rules || []);
        const logoRules = rules.filter(rule => 
            rule.selectorText && 
            (rule.selectorText.includes('.logo') || rule.selectorText.includes('logo-text'))
        );
        
        if (logoRules.length > 0) {
            console.log(`Stylesheet ${index}:`, sheet.href || 'inline');
            logoRules.forEach(rule => {
                console.log('Selector:', rule.selectorText);
                console.log('Letter spacing rule:', rule.style.letterSpacing);
                console.log('Font family rule:', rule.style.fontFamily);
                console.log('Full rule:', rule.cssText);
                console.log('---');
            });
        }
    } catch (e) {
        console.log(`Cannot access stylesheet ${index}:`, e.message);
    }
});

// Test dostupných fontů
console.log('\n=== FONT AVAILABILITY TEST ===');
const testFonts = ['Arial', 'Courier New', 'monospace', 'sans-serif'];
testFonts.forEach(font => {
    const testElement = document.createElement('span');
    testElement.style.fontFamily = font;
    testElement.style.position = 'absolute';
    testElement.style.visibility = 'hidden';
    testElement.textContent = 'DenziCare';
    document.body.appendChild(testElement);
    
    const computedFont = window.getComputedStyle(testElement).fontFamily;
    console.log(`${font}: ${computedFont}`);
    
    document.body.removeChild(testElement);
});

// Vizuální test letter-spacing
console.log('\n=== VISUAL LETTER SPACING TEST ===');
if (logoTextElement) {
    console.log('Logo text content:', logoTextElement.textContent);
    console.log('Logo text innerHTML:', logoTextElement.innerHTML);
    
    // Temporary visual test
    const originalSpacing = logoTextElement.style.letterSpacing;
    logoTextElement.style.letterSpacing = '5px';
    logoTextElement.style.backgroundColor = 'yellow';
    
    setTimeout(() => {
        console.log('Visual test applied - check logo now!');
        setTimeout(() => {
            logoTextElement.style.letterSpacing = originalSpacing || '2px';
            logoTextElement.style.backgroundColor = '';
            console.log('Visual test reverted');
        }, 3000);
    }, 100);
}