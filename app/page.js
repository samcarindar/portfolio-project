'use client';

import ArrowForwardIcon from '@mui/icons-material/ArrowForwardRounded';
import CodeIcon from '@mui/icons-material/CodeRounded';
import DesignServicesIcon from '@mui/icons-material/DesignServicesRounded';
import RocketLaunchIcon from '@mui/icons-material/RocketLaunchRounded';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/EmailRounded';
import OpenInNewIcon from '@mui/icons-material/OpenInNewRounded';

import AppBar from '@mui/material/AppBar';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import { alpha } from '@mui/material/styles';

import { ThemeToggle } from './_components/theme-toggle';

// ----------------------------------------------------------------------

const SKILLS = [
  {
    icon: <CodeIcon fontSize="large" />,
    title: 'Frontend Engineering',
    description:
      'Building fast, accessible interfaces with React, Next.js and TypeScript — from design system to production.',
    color: 'primary',
  },
  {
    icon: <DesignServicesIcon fontSize="large" />,
    title: 'UI / UX Design',
    description:
      'Turning ideas into clean, usable layouts. Component-driven design with a strong eye for detail and motion.',
    color: 'info',
  },
  {
    icon: <RocketLaunchIcon fontSize="large" />,
    title: 'Product Delivery',
    description:
      'Shipping end-to-end: architecture, performance, CI/CD and the small polish that makes products feel great.',
    color: 'warning',
  },
];

const TECH = [
  'React',
  'Next.js',
  'TypeScript',
  'Material UI',
  'Node.js',
  'Tailwind CSS',
  'Figma',
  'PostgreSQL',
];

const PROJECTS = [
  {
    title: 'Minimal Dashboard',
    tag: 'Web App',
    description: 'Analytics dashboard with real-time charts, role-based access and a themeable design system.',
    color: 'primary',
  },
  {
    title: 'Commerce Storefront',
    tag: 'E-commerce',
    description: 'Headless storefront with server components, blazing-fast search and a smooth checkout flow.',
    color: 'info',
  },
  {
    title: 'Portfolio Studio',
    tag: 'Design',
    description: 'A flexible portfolio builder with drag-and-drop sections and instant light/dark theming.',
    color: 'warning',
  },
];

// ----------------------------------------------------------------------

export default function Home() {
  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <AppBar
        position="sticky"
        color="transparent"
        elevation={0}
        sx={{
          backdropFilter: 'blur(8px)',
          bgcolor: (theme) => alpha(theme.palette.background.default, 0.8),
          borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ gap: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 800, flexGrow: 1 }}>
              suchanon
              <Box component="span" sx={{ color: 'primary.main' }}>
                .
              </Box>
            </Typography>

            <Stack direction="row" spacing={0.5} sx={{ display: { xs: 'none', sm: 'flex' } }}>
              <Button color="inherit" href="#work">
                Work
              </Button>
              <Button color="inherit" href="#about">
                About
              </Button>
              <Button color="inherit" href="#contact">
                Contact
              </Button>
            </Stack>

            <ThemeToggle />
            <Button
              variant="contained"
              href="#contact"
              sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
            >
              Hire me
            </Button>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Hero */}
      <Container maxWidth="lg" sx={{ py: { xs: 8, md: 14 } }}>
        <Stack spacing={3} alignItems="center" textAlign="center" sx={{ maxWidth: 760, mx: 'auto' }}>
          <Chip label="Available for freelance work" color="primary" variant="soft" sx={{ fontWeight: 600 }} />
          <Typography variant="h1">
            Hi, I&apos;m Suchanon —{' '}
            <Box component="span" sx={{ color: 'primary.main' }}>
              Frontend Developer
            </Box>
          </Typography>
          <Typography variant="body1" sx={{ color: 'text.secondary', fontSize: 18, maxWidth: 560 }}>
            I design and build modern web experiences that are fast, accessible and delightful — with a
            focus on clean code and thoughtful details.
          </Typography>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ pt: 1 }}>
            <Button size="large" variant="contained" endIcon={<ArrowForwardIcon />} href="#work">
              View my work
            </Button>
            <Button size="large" variant="outlined" color="inherit" href="#contact">
              Get in touch
            </Button>
          </Stack>
          <Stack direction="row" spacing={1} sx={{ pt: 2 }}>
            <IconButton href="https://github.com" target="_blank" aria-label="GitHub">
              <GitHubIcon />
            </IconButton>
            <IconButton href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
              <LinkedInIcon />
            </IconButton>
            <IconButton href="mailto:hello@example.com" aria-label="Email">
              <EmailIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Container>

      {/* Skills */}
      <Container maxWidth="lg" id="about" sx={{ py: { xs: 6, md: 10 } }}>
        <Stack spacing={1} textAlign="center" sx={{ mb: 6 }}>
          <Typography variant="overline" sx={{ color: 'primary.main' }}>
            What I do
          </Typography>
          <Typography variant="h2">Turning ideas into products</Typography>
        </Stack>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          }}
        >
          {SKILLS.map((skill) => (
            <Card
              key={skill.title}
              sx={{
                p: 4,
                height: '100%',
                transition: (theme) => theme.transitions.create(['transform', 'box-shadow']),
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: (theme) => theme.customShadows?.z24,
                },
              }}
            >
              <Avatar
                variant="rounded"
                sx={{
                  width: 56,
                  height: 56,
                  mb: 3,
                  color: `${skill.color}.main`,
                  bgcolor: (theme) => alpha(theme.palette[skill.color].main, 0.12),
                }}
              >
                {skill.icon}
              </Avatar>
              <Typography variant="h5" sx={{ mb: 1 }}>
                {skill.title}
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {skill.description}
              </Typography>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Tech stack */}
      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Card sx={{ p: { xs: 3, md: 5 }, bgcolor: 'background.neutral', boxShadow: 'none' }}>
          <Typography variant="h6" textAlign="center" sx={{ mb: 3, color: 'text.secondary' }}>
            Tools & technologies I work with
          </Typography>
          <Stack direction="row" spacing={1.5} useFlexGap flexWrap="wrap" justifyContent="center">
            {TECH.map((tech) => (
              <Chip key={tech} label={tech} sx={{ fontWeight: 600, px: 1 }} />
            ))}
          </Stack>
        </Card>
      </Container>

      {/* Projects */}
      <Container maxWidth="lg" id="work" sx={{ py: { xs: 6, md: 10 } }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems={{ sm: 'flex-end' }}
          spacing={1}
          sx={{ mb: 6 }}
        >
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main' }}>
              Selected work
            </Typography>
            <Typography variant="h2">Featured projects</Typography>
          </Box>
          <Button endIcon={<ArrowForwardIcon />} href="https://github.com" target="_blank">
            See all projects
          </Button>
        </Stack>
        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
          }}
        >
          {PROJECTS.map((project) => (
            <Card key={project.title} sx={{ overflow: 'hidden', height: '100%' }}>
              <Box
                sx={{
                  height: 160,
                  background: (theme) =>
                    `linear-gradient(135deg, ${theme.palette[project.color].light}, ${theme.palette[project.color].dark})`,
                }}
              />
              <Box sx={{ p: 3 }}>
                <Chip label={project.tag} size="small" color={project.color} variant="soft" sx={{ mb: 1.5 }} />
                <Typography variant="h5" sx={{ mb: 1 }}>
                  {project.title}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
                  {project.description}
                </Typography>
                <Button size="small" endIcon={<OpenInNewIcon />}>
                  View case study
                </Button>
              </Box>
            </Card>
          ))}
        </Box>
      </Container>

      {/* Contact CTA */}
      <Container maxWidth="lg" id="contact" sx={{ py: { xs: 6, md: 10 } }}>
        <Card
          sx={{
            p: { xs: 4, md: 8 },
            textAlign: 'center',
            color: 'common.white',
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
          }}
        >
          <Typography variant="h2" sx={{ mb: 2 }}>
            Let&apos;s build something great
          </Typography>
          <Typography variant="body1" sx={{ mb: 4, opacity: 0.85, maxWidth: 520, mx: 'auto' }}>
            Have a project in mind or just want to say hi? I&apos;m always open to new opportunities.
          </Typography>
          <Button
            size="large"
            variant="contained"
            color="inherit"
            startIcon={<EmailIcon />}
            href="mailto:hello@example.com"
            sx={{ color: 'primary.main', bgcolor: 'common.white' }}
          >
            Say hello
          </Button>
        </Card>
      </Container>

      {/* Footer */}
      <Divider />
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          justifyContent="space-between"
          alignItems="center"
          spacing={2}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            © 2026 Suchanon. Built with Next.js & Material UI.
          </Typography>
          <Stack direction="row" spacing={2}>
            <Link href="https://github.com" target="_blank" color="text.secondary" underline="hover" variant="body2">
              GitHub
            </Link>
            <Link href="https://linkedin.com" target="_blank" color="text.secondary" underline="hover" variant="body2">
              LinkedIn
            </Link>
            <Link href="mailto:hello@example.com" color="text.secondary" underline="hover" variant="body2">
              Email
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}
