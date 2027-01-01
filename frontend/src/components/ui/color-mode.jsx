'use client'

import { ClientOnly, IconButton, Skeleton, Span } from '@chakra-ui/react'
import * as React from 'react'
import { LuMoon, LuSun } from 'react-icons/lu'

const ColorModeContext = React.createContext(null)

export function ColorModeProvider(props) {
  // colorMode = stores the current theme.
  // setColorMode = changes the theme.
  // useState('light') = initially sets the theme to light.
  const [colorMode, setColorMode] = React.useState(() => {
    // window = represents the browser window.
    // localStorage = browser storage that keeps data even after refreshing the page.
    // getItem('theme') = retrieves the value saved under the key 'theme'.
    const storedMode = window.localStorage.getItem('theme')
    
      // Saved theme is dark → use dark.
      // Saved theme is light → use light.
      // No valid saved theme → check the operating system.
      // Operating system prefers dark → use dark.
      // Otherwise → use light.
      return storedMode === 'dark' || storedMode === 'light'
        ? storedMode
        : window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light'
  })

  // useEffect() is a React Hook.It allows you to execute code after React renders a component.
  React.useEffect(() => {
    document.documentElement.classList.remove('light', 'dark')
    document.documentElement.classList.add(colorMode)
    document.documentElement.style.colorScheme = colorMode
    window.localStorage.setItem('theme', colorMode)
  }, [colorMode])

  const value = React.useMemo(() => ({
    colorMode,
    setColorMode,
    toggleColorMode: () => setColorMode((mode) => mode === 'dark' ? 'light' : 'dark'),
  }), [colorMode])

  return <ColorModeContext.Provider value={value}>{props.children}</ColorModeContext.Provider>
}

export function useColorMode() {
  const value = React.useContext(ColorModeContext)
  if (!value) throw new Error('useColorMode must be used within ColorModeProvider')
  return value
}

export function useColorModeValue(light, dark) {
  const { colorMode } = useColorMode()
  return colorMode === 'dark' ? dark : light
}

export function ColorModeIcon() {
  const { colorMode } = useColorMode()
  return colorMode === 'dark' ? <LuMoon /> : <LuSun />
}

export const ColorModeButton = React.forwardRef(
  function ColorModeButton(props, ref) {
    const { toggleColorMode } = useColorMode()
    return (
      <ClientOnly fallback={<Skeleton boxSize='9' />}>
        <IconButton
          onClick={toggleColorMode}
          variant='ghost'
          aria-label='Toggle color mode'
          size='sm'
          ref={ref}
          {...props}
          css={[{ _icon: { width: '5', height: '5' } }, props.css]}
        >
          <ColorModeIcon />
        </IconButton>
      </ClientOnly>
    )
  },
)

export const LightMode = React.forwardRef(function LightMode(props, ref) {
  return (
    <Span
      color='fg'
      display='contents'
      colorPalette='gray'
      colorScheme='light'
      ref={ref}
      {...props}
      className={['chakra-theme light', props.className]
        .filter(Boolean)
        .join(' ')}
    />
  )
})

export const DarkMode = React.forwardRef(function DarkMode(props, ref) {
  return (
    <Span
      color='fg'
      display='contents'
      colorPalette='gray'
      colorScheme='dark'
      ref={ref}
      {...props}
      className={['chakra-theme dark', props.className]
        .filter(Boolean)
        .join(' ')}
    />
  )
})
