// Content loader and utilities
document.addEventListener('DOMContentLoaded', function() {
    // Highlight code blocks if any
    const codeBlocks = document.querySelectorAll('pre code');
    codeBlocks.forEach(block => {
        block.style.backgroundColor = '#f4f4f4';
        block.style.padding = '15px';
        block.style.borderRadius = '5px';
        block.style.display = 'block';
        block.style.overflowX = 'auto';
    });

    // Add copy button to code blocks
    codeBlocks.forEach(block => {
        const button = document.createElement('button');
        button.textContent = 'Copy';
        button.style.cssText = `
            position: absolute;
            top: 5px;
            right: 5px;
            padding: 5px 10px;
            background-color: var(--secondary-color);
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 12px;
        `;
        
        const pre = block.parentElement;
        pre.style.position = 'relative';
        pre.appendChild(button);

        button.addEventListener('click', function() {
            navigator.clipboard.writeText(block.textContent);
            button.textContent = 'Copied!';
            setTimeout(() => {
                button.textContent = 'Copy';
            }, 2000);
        });
    });

    // Add print functionality
    const printBtn = document.createElement('button');
    printBtn.innerHTML = '🖨️ Print';
    printBtn.className = 'print-button';
    printBtn.style.cssText = `
        position: fixed;
        bottom: 90px;
        right: 30px;
        padding: 12px 20px;
        background-color: var(--primary-color);
        color: white;
        border: none;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
        font-weight: 600;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 999;
        box-shadow: 0 4px 10px rgba(0,0,0,0.2);
    `;

    // Only show print button on content pages
    if (document.querySelector('.content-section')) {
        document.body.appendChild(printBtn);

        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                printBtn.style.opacity = '1';
                printBtn.style.visibility = 'visible';
            } else {
                printBtn.style.opacity = '0';
                printBtn.style.visibility = 'hidden';
            }
        });

        printBtn.addEventListener('click', function() {
            window.print();
        });

        printBtn.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'var(--secondary-color)';
            this.style.transform = 'scale(1.05)';
        });

        printBtn.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'var(--primary-color)';
            this.style.transform = 'scale(1)';
        });
    }

    // Add reading progress bar
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 4px;
        background: linear-gradient(90deg, var(--secondary-color), var(--accent-color));
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', function() {
        const windowHeight = window.innerHeight;
        const documentHeight = document.documentElement.scrollHeight - windowHeight;
        const scrolled = window.scrollY;
        const progress = (scrolled / documentHeight) * 100;
        progressBar.style.width = progress + '%';
    });

    // Add last updated date
    const footer = document.querySelector('footer');
    if (footer) {
        const lastUpdated = document.createElement('p');
        lastUpdated.style.fontSize = '0.85rem';
        lastUpdated.style.opacity = '0.8';
        lastUpdated.style.marginTop = '10px';
        lastUpdated.textContent = `Last Updated: ${new Date().toLocaleDateString('id-ID', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })}`;
        footer.appendChild(lastUpdated);
    }
});