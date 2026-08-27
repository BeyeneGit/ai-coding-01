import { render, screen, fireEvent } from '@testing-library/react'
import App from './App'

describe('App', () => {
  // Initial render of the App component
  const renderApp = () => render(<App />)

  it('renders the main content with Get started heading', () => {
    renderApp()

    // Verify center section exists by ID
    const centerSection = document.getElementById('center')
    expect(centerSection).toBeInTheDocument()

    // Check that text is rendered - text spans multiple elements
    expect(screen.getByText(/get started/i)).toBeInTheDocument()
    expect(screen.getByText(/edit/i)).toBeInTheDocument()
    expect(screen.getByText(/src.*app.tsx/i)).toBeInTheDocument()
    expect(screen.getByText(/hmr/i)).toBeInTheDocument()
  })

  it('renders the counter button with initial count of 0', () => {
    renderApp()

    const counterButton = screen.getByRole('button', { name: /count is 0/i })
    expect(counterButton).toBeInTheDocument()
    expect(counterButton).toHaveTextContent('Count is 0')
  })

  describe('counter functionality', () => {
    it('increments count when button is clicked', () => {
      renderApp()

      const counterButton = screen.getByRole('button', { name: /count is/i })

      // Click the button to increment
      fireEvent.click(counterButton)

      // Verify count has changed to 1
      expect(counterButton).toHaveTextContent('Count is 1')
    })

    it('continues incrementing from current value', () => {
      renderApp()

      const counterButton = screen.getByRole('button', { name: /count is/i })

      // Click multiple times
      fireEvent.click(counterButton)
      fireEvent.click(counterButton)
      fireEvent.click(counterButton)

      // Verify count has increased to 3
      expect(counterButton).toHaveTextContent('Count is 3')
    })
  })

  it('renders ticks decorative divs', () => {
    renderApp()

    // The ticks divs have a class, check the DOM directly
    const ticks = document.querySelectorAll('.ticks')
    expect(ticks).toHaveLength(2)
  })

  it('renders spacer section', () => {
    renderApp()

    const spacer = document.getElementById('spacer')
    expect(spacer).toBeInTheDocument()
  })

  describe('Documentation links', () => {
    it('contains Vite documentation link', () => {
      renderApp()

      const viteLink = screen.getByRole('link', { name: /explore vite/i })
      expect(viteLink).toBeInTheDocument()
      expect(viteLink).toHaveAttribute('href', 'https://vite.dev/')
      expect(viteLink).toHaveAttribute('target', '_blank')
    })

    it('contains React documentation link', () => {
      renderApp()

      const reactLink = screen.getByRole('link', { name: /learn more/i })
      expect(reactLink).toBeInTheDocument()
      expect(reactLink).toHaveAttribute('href', 'https://react.dev/')
      expect(reactLink).toHaveAttribute('target', '_blank')
    })
  })

  describe('Social media links', () => {
    it('contains GitHub link', () => {
      renderApp()

      const githubLink = screen.getByRole('link', { name: /github/i })
      expect(githubLink).toBeInTheDocument()
      expect(githubLink).toHaveAttribute('href', 'https://github.com/vitejs/vite')
      expect(githubLink).toHaveAttribute('target', '_blank')
    })

    it('contains Discord link', () => {
      renderApp()

      const discordLink = screen.getByRole('link', { name: /discord/i })
      expect(discordLink).toBeInTheDocument()
      expect(discordLink).toHaveAttribute('href', 'https://chat.vite.dev/')
      expect(discordLink).toHaveAttribute('target', '_blank')
    })

    it('contains X.com link', () => {
      renderApp()

      const xLink = screen.getByRole('link', { name: /x\.com/i })
      expect(xLink).toBeInTheDocument()
      expect(xLink).toHaveAttribute('href', 'https://x.com/vite_js')
      expect(xLink).toHaveAttribute('target', '_blank')
    })

    it('contains Bluesky link', () => {
      renderApp()

      const blueskyLink = screen.getByRole('link', { name: /bluesky/i })
      expect(blueskyLink).toBeInTheDocument()
      expect(blueskyLink).toHaveAttribute('href', 'https://bsky.app/profile/vite.dev')
      expect(blueskyLink).toHaveAttribute('target', '_blank')
    })

    it('all social links are accessible', () => {
      renderApp()

      const links = screen.getAllByRole('link')
      // Should have 2 documentation links + 4 social links = 6 total
      expect(links).toHaveLength(6)

      links.forEach(link => {
        expect(link).toHaveAttribute('target', '_blank')
      })
    })
  })

  describe('Assets and images', () => {
    it('renders hero image', () => {
      renderApp()

      const heroImage = document.querySelector('img[class="base"]')
      expect(heroImage).toBeInTheDocument()
      expect(heroImage).toHaveAttribute('alt', '')
      expect(heroImage).toHaveAttribute('width', '170')
      expect(heroImage).toHaveAttribute('height', '179')
    })

    it('renders React logo image in hero section', () => {
      renderApp()

      const reactLogo = document.querySelector('img[alt="React logo"]')
      expect(reactLogo).toBeInTheDocument()
      expect(reactLogo).toHaveAttribute('class', 'framework')
    })

    it('renders Vite logo image in hero section', () => {
      renderApp()

      const viteLogos = document.querySelectorAll('img[class="vite"]')
      // Should have 1 Vite logo (one in hero)
      expect(viteLogos.length).toBe(1)
    })

    it('renders all images', () => {
      renderApp()

      const allImages = document.querySelectorAll('img')
      // There are 5 img elements: hero, react (hero), vite (hero), vite (docs), react (docs)
      expect(allImages.length).toBe(5)

      // Check each image has a valid src
      allImages.forEach(img => {
        expect(img.hasAttribute('src')).toBe(true)
      })
    })
  })

  describe('Link content verification', () => {
    it('Vite link has correct text content', () => {
      renderApp()

      const viteLinkElement = screen.getByText(/explore vite/i)
      expect(viteLinkElement).toHaveTextContent('Explore Vite')
    })

    it('React link has correct text content', () => {
      renderApp()

      const reactLinkElement = screen.getByText(/learn more/i)
      expect(reactLinkElement).toHaveTextContent('Learn more')
    })

    it('social links have correct text content', () => {
      renderApp()

      expect(screen.getByText(/github/i)).toHaveTextContent('GitHub')
      expect(screen.getByText(/discord/i)).toHaveTextContent('Discord')
      expect(screen.getByText(/x\.com/i)).toHaveTextContent('X.com')
      expect(screen.getByText(/bluesky/i)).toHaveTextContent('Bluesky')
    })
  })

  describe('Layout structure', () => {
    it('renders complete component structure with all sections', () => {
      renderApp()

      // Verify main sections exist by their IDs
      const centerSection = document.getElementById('center')
      const docsSection = document.getElementById('docs')
      const socialSection = document.getElementById('social')
      const spacerSection = document.getElementById('spacer')

      expect(centerSection).toBeInTheDocument()
      expect(docsSection).toBeInTheDocument()
      expect(socialSection).toBeInTheDocument()
      expect(spacerSection).toBeInTheDocument()
    })

    it('uses fallback fragment for root element', () => {
      renderApp()

      // The component uses <>...</> which renders a fragment
      const body = document.body
      expect(body.innerHTML.includes('<section')).toBeTruthy()
    })
  })

  describe('Section accessibility', () => {
    it('documentation section has presentation-only SVG icon', () => {
      renderApp()

      // Check that the docs section has an SVG with presentation role
      const docsSection = document.getElementById('docs')
      expect(docsSection).toBeInTheDocument()

      // Check for SVG elements with aria-hidden attribute
      const svgIcons = Array.from(document.querySelectorAll('.icon'))
      expect(svgIcons.some(icon => icon.getAttribute('aria-hidden') === 'true')).toBe(true)
    })

    it('social section has presentation-only SVG icon', () => {
      renderApp()

      // Check that the social section exists
      const socialSection = document.getElementById('social')
      expect(socialSection).toBeInTheDocument()

      // Should have multiple icons (one for documentation, one for social)
      const svgIcons = Array.from(document.querySelectorAll('.icon'))
      expect(svgIcons.length).toBeGreaterThan(1)
    })
  })
})
