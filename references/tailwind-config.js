    tailwind.config = {
      theme: {
        fontSize: {
          'xs':   '0.625rem',
          'sm':   '0.75rem',
          'md':   '0.8125rem',
          'base': '0.9rem',
          'lg':   '1rem',
          'xl':   '1.125rem',
          '2xl':  '1.25rem',
          '3xl':  '1.5rem',
          '4xl':  '2rem',
        },
        screens: {
          sm: '600px',
          md: '960px',
          lg: '1280px',
          xl: '1440px',
        },
        extend: {
          spacing: {
            '13': '3.25rem', '15': '3.75rem', '18': '4.5rem', '22': '5.5rem',
            '26': '6.5rem', '30': '7.5rem', '50': '12.5rem', '90': '22.5rem',
          }
        }
      }
    }
