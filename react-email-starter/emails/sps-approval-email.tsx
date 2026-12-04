import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from '@react-email/components';
import * as React from 'react';

export type SpsApprovalEmailProps = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  jobTitle: string;
  attendeeType: string;
  billingStreet: string;
  billingCity: string;
  billingState: string;
  billingZip: string;
  totalAmount: number;
  registrantId: string;
};

const NAVY = '#15345e';
const DEEP = '#071e36';
const ORANGE = '#e54926';
const GOLD = '#f4aa00';
const GRAY_BG = '#f3f4f6';
const GRAY_BORDER = '#e5e7eb';
const DARK = '#111827';
const MUTED = '#6b7280';

const SITE = 'https://www.southeasternpacksummit.com';
const HEADER_BG =
  'https://autopacksummitapp94b14feadba64f23aff0ed8deae77b99bc6-dev.s3.us-east-1.amazonaws.com/public/email-header.png';
const LOGO_URL = `${SITE}/mark-on-dark.png`;
const CONTACT_EMAIL = 'info@packagingschool.com';

const EVENT_TITLE = 'Southeastern Packaging Summit 2027';
const EVENT_LOCATION =
  'Madren Conference Center, 230 Madren Center Drive, Clemson, SC 29634';
const EVENT_START = '20270419T160000Z';
const EVENT_END = '20270420T163000Z';

const font = { fontFamily: 'Helvetica Neue, Helvetica, Arial, sans-serif' };

const ATTENDEE_LABELS: Record<string, string> = {
  OEM: 'Brand owners / packaging engineers / procurement',
  SOLUTIONPROVIDER: 'Solution provider',
  SPONSOR: 'Sponsor',
  SPEAKER: 'Speaker',
  TIER1: 'Tier 1',
  STAFF: 'Staff',
  EXHIBITOR: 'Exhibitor',
};

function money(amount: number) {
  return `$${amount.toLocaleString('en-US')}`;
}

function calendarLinks(dashboardUrl: string) {
  const details = `Reception and tours on April 19, then the summit on April 20. All times Eastern. ${dashboardUrl}`;
  const title = encodeURIComponent(EVENT_TITLE);
  const location = encodeURIComponent(EVENT_LOCATION);
  const body = encodeURIComponent(details);
  return {
    google: `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${EVENT_START}/${EVENT_END}&location=${location}&details=${body}`,
    outlook: `https://outlook.live.com/calendar/0/action/compose?subject=${title}&startdt=2027-04-19T12:00:00&enddt=2027-04-20T12:30:00&location=${location}&body=${body}`,
    yahoo: `https://calendar.yahoo.com/?v=60&title=${title}&st=${EVENT_START}&et=${EVENT_END}&in_loc=${location}&desc=${body}`,
  };
}

export function SpsApprovalEmail({
  firstName,
  lastName,
  email,
  phone,
  company,
  jobTitle,
  attendeeType,
  billingStreet,
  billingCity,
  billingState,
  billingZip,
  totalAmount,
  registrantId,
}: SpsApprovalEmailProps) {
  const dashboardUrl = `${SITE}/registrants/${registrantId}`;
  const calendars = calendarLinks(dashboardUrl);
  const attendeeLabel = ATTENDEE_LABELS[attendeeType] || attendeeType || 'Registration';
  const cityLine = [billingCity, billingState, billingZip].filter(Boolean).join(' ');

  return (
    <Html>
      <Head>
        <meta name='color-scheme' content='light dark' />
        <meta name='supported-color-schemes' content='light dark' />
        <style>{`
          :root { color-scheme: light dark; supported-color-schemes: light dark; }
          @media (prefers-color-scheme: dark) {
            .sps-paper, .sps-paper > tbody > tr > td { background-color: #ffffff !important; }
            .sps-paper p, .sps-paper a, .sps-paper span { color: #111827 !important; -webkit-text-fill-color: #111827 !important; }
            p.sps-muted, .sps-muted { color: #4b5563 !important; -webkit-text-fill-color: #4b5563 !important; }
            .sps-card, .sps-card > tbody > tr > td { background-color: #f3f4f6 !important; }
            .sps-header, .sps-paid { background-color: #071e36 !important; }
            .sps-footer { background-color: #15345e !important; }
            .sps-header p, .sps-header span,
            .sps-footer p, .sps-footer span,
            .sps-paid p, .sps-paid span,
            p.sps-on-dark {
              color: #ffffff !important;
              -webkit-text-fill-color: #ffffff !important;
            }
            p.sps-gold, a.sps-gold, .sps-header a.sps-gold, .sps-footer a.sps-gold {
              color: #f4aa00 !important;
              -webkit-text-fill-color: #f4aa00 !important;
            }
            a.sps-btn, a.sps-btn span { color: #ffffff !important; -webkit-text-fill-color: #ffffff !important; }
            a.sps-btn-orange { background-color: #e54926 !important; }
            a.sps-btn-navy { background-color: #15345e !important; }
            a.sps-btn-deep { background-color: #071e36 !important; }
          }
          [data-ogsc] .sps-paper p { color: #111827 !important; }
          [data-ogsc] p.sps-on-dark, [data-ogsc] .sps-header p, [data-ogsc] .sps-footer p, [data-ogsc] .sps-paid p { color: #ffffff !important; }
          [data-ogsc] a.sps-gold, [data-ogsc] p.sps-gold { color: #f4aa00 !important; }
          [data-ogsb] .sps-paper, [data-ogsb] .sps-paper > tbody > tr > td { background-color: #ffffff !important; }
          [data-ogsb] .sps-card, [data-ogsb] .sps-card > tbody > tr > td { background-color: #f3f4f6 !important; }
          [data-ogsb] .sps-header, [data-ogsb] .sps-paid { background-color: #071e36 !important; }
          [data-ogsb] .sps-footer { background-color: #15345e !important; }
        `}</style>
      </Head>
      <Preview>
        {`${firstName}, your registration for the Southeastern Packaging Summit has been APPROVED.`}
      </Preview>
      <Body className='sps-paper' style={{ margin: 0, padding: 0, backgroundColor: GRAY_BG, color: DARK, ...font }}>
        <Container
          className='sps-paper'
          style={{
            maxWidth: '600px',
            width: '100%',
            margin: '0 auto',
            backgroundColor: '#ffffff',
            color: DARK,
            ...font,
          }}
        >
          <Img
            src={`${SITE}/api/email-open?id=${encodeURIComponent(registrantId)}`}
            width='1'
            height='1'
            alt=''
            style={{ display: 'none' }}
          />

          <Section
            style={{
              backgroundColor: GOLD,
              height: '6px',
              lineHeight: '6px',
              fontSize: '0',
            }}
          >
            &nbsp;
          </Section>
          <Section
            className='sps-header'
            bgcolor='#071e36'
            style={{
              backgroundColor: DEEP,
              backgroundImage: `url(${HEADER_BG})`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'center',
              backgroundSize: 'cover',
              padding: '28px 32px 32px',
              textAlign: 'center' as const,
            }}
          >
            <Img
              src={LOGO_URL}
              width='56'
              height='60'
              alt='Southeastern Packaging Summit'
              style={{ display: 'block', margin: '0 auto 16px' }}
            />
            <Text
              className='sps-gold'
              style={{
                margin: '0 0 10px',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '2px',
                textTransform: 'uppercase' as const,
                color: GOLD,
                ...font,
              }}
            >
              The Packaging School
            </Text>
            <Text
              className='sps-on-dark'
              style={{
                margin: '0 0 12px',
                fontSize: '30px',
                lineHeight: '1.15',
                fontWeight: 700,
                color: '#ffffff',
                ...font,
              }}
            >
              Southeastern
              <br />
              Packaging Summit
            </Text>
            <Text
              className='sps-on-dark'
              style={{
                margin: 0,
                fontSize: '14px',
                lineHeight: '1.5',
                color: '#ffffff',
                ...font,
              }}
            >
              April 19–20, 2027
              <br />
              Madren Conference Center · Clemson, South Carolina
            </Text>
          </Section>
          <Section
            style={{
              backgroundColor: ORANGE,
              height: '4px',
              lineHeight: '4px',
              fontSize: '0',
            }}
          >
            &nbsp;
          </Section>

          <Section style={{ padding: '36px 32px 0', textAlign: 'center' as const }}>
            <Text
              style={{
                fontSize: '24px',
                fontWeight: 700,
                color: DARK,
                margin: '0 0 12px',
                lineHeight: '1.3',
                ...font,
              }}
            >
              {`${firstName}, your registration has been received and is APPROVED.`}
            </Text>
            <Text
              style={{
                fontSize: '15px',
                color: MUTED,
                margin: '0 0 24px',
                lineHeight: '1.5',
                ...font,
              }}
            >
              View your dashboard to check the status of your registration. Your
              receipt is below.
            </Text>
            <Button
              href={dashboardUrl}
              className='sps-btn sps-btn-orange'
              style={{
                backgroundColor: ORANGE,
                color: '#ffffff',
                padding: '12px 32px',
                borderRadius: '6px',
                fontSize: '14px',
                fontWeight: 700,
                textDecoration: 'none',
                ...font,
              }}
            >
              View Your Dashboard
            </Button>
          </Section>

          <Section style={{ padding: '32px 32px 0' }}>
            <Hr style={{ borderColor: GRAY_BORDER, margin: 0 }} />
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Text
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: MUTED,
                textTransform: 'uppercase' as const,
                letterSpacing: '1px',
                margin: '0 0 16px',
                ...font,
              }}
            >
              Order Summary
            </Text>
            <Row>
              <Column style={{ width: '50%', verticalAlign: 'top' }}>
                <Text style={{ fontSize: '13px', fontWeight: 700, color: DARK, margin: '0 0 6px', ...font }}>
                  Registrant
                </Text>
                <Text style={{ fontSize: '13px', color: DARK, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                  {firstName} {lastName}
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                  {jobTitle}
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                  {company}
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                  {email}
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: 0, lineHeight: '1.5', ...font }}>
                  {phone}
                </Text>
              </Column>
              <Column style={{ width: '50%', verticalAlign: 'top' }}>
                <Text style={{ fontSize: '13px', fontWeight: 700, color: DARK, margin: '0 0 6px', ...font }}>
                  Billing Address
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                  {billingStreet}
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: 0, lineHeight: '1.5', ...font }}>
                  {cityLine}
                </Text>
              </Column>
            </Row>

            <Section style={{ marginTop: '20px' }}>
              <Section
                className='sps-card'
                style={{
                  backgroundColor: GRAY_BG,
                  borderRadius: '6px 6px 0 0',
                  padding: '8px 12px',
                }}
              >
                <Row>
                  <Column style={{ width: '50%' }}>
                    <Text style={{ fontSize: '12px', fontWeight: 700, color: MUTED, margin: 0, ...font }}>
                      Item
                    </Text>
                  </Column>
                  <Column style={{ width: '25%', textAlign: 'center' as const }}>
                    <Text style={{ fontSize: '12px', fontWeight: 700, color: MUTED, margin: 0, ...font }}>
                      Qty
                    </Text>
                  </Column>
                  <Column style={{ width: '25%', textAlign: 'right' as const }}>
                    <Text style={{ fontSize: '12px', fontWeight: 700, color: MUTED, margin: 0, ...font }}>
                      Amount
                    </Text>
                  </Column>
                </Row>
              </Section>
              <Section
                style={{
                  padding: '10px 12px',
                  borderBottom: `1px solid ${GRAY_BORDER}`,
                }}
              >
                <Row>
                  <Column style={{ width: '50%' }}>
                    <Text style={{ fontSize: '13px', color: DARK, margin: 0, ...font }}>
                      General Admission ({attendeeLabel})
                    </Text>
                  </Column>
                  <Column style={{ width: '25%', textAlign: 'center' as const }}>
                    <Text style={{ fontSize: '13px', color: DARK, margin: 0, ...font }}>
                      1
                    </Text>
                  </Column>
                  <Column style={{ width: '25%', textAlign: 'right' as const }}>
                    <Text style={{ fontSize: '13px', color: DARK, margin: 0, ...font }}>
                      {money(totalAmount)}
                    </Text>
                  </Column>
                </Row>
              </Section>
              <Section
                className='sps-paid'
                bgcolor='#071e36'
                style={{
                  backgroundColor: DEEP,
                  borderRadius: '0 0 6px 6px',
                  padding: '12px',
                }}
              >
                <Row>
                  <Column style={{ width: '50%' }}>
                    <Text className='sps-on-dark' style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', margin: 0, ...font }}>
                      Paid
                    </Text>
                  </Column>
                  <Column style={{ width: '50%', textAlign: 'right' as const }}>
                    <Text className='sps-on-dark' style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff', margin: 0, ...font }}>
                      {money(totalAmount)}
                    </Text>
                  </Column>
                </Row>
              </Section>
            </Section>

            <Section style={{ textAlign: 'center' as const, padding: '20px 0 0' }}>
              <Button
                href={dashboardUrl}
                className='sps-btn sps-btn-navy'
                style={{
                  backgroundColor: NAVY,
                  color: '#ffffff',
                  padding: '10px 28px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  ...font,
                }}
              >
                Download Receipt
              </Button>
            </Section>
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Hr style={{ borderColor: GRAY_BORDER, margin: 0 }} />
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Text
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: DARK,
                textAlign: 'center' as const,
                margin: '0 0 16px',
                ...font,
              }}
            >
              Event Details &amp; Agenda
            </Text>
            <Section
              className='sps-card'
              style={{
                backgroundColor: GRAY_BG,
                borderRadius: '8px',
                padding: '20px',
              }}
            >
              <Row>
                <Column style={{ width: '50%', verticalAlign: 'top', paddingRight: '8px' }}>
                  <Text
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: NAVY,
                      margin: '0 0 6px',
                      textTransform: 'uppercase' as const,
                      ...font,
                    }}
                  >
                    Monday
                    <br />
                    April 19
                  </Text>
                  <Text style={{ fontSize: '13px', color: DARK, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                    Facility tours, 12:00 PM
                  </Text>
                  <Text style={{ fontSize: '13px', color: DARK, margin: 0, lineHeight: '1.5', ...font }}>
                    Cocktail reception, 5:30 PM
                  </Text>
                </Column>
                <Column style={{ width: '50%', verticalAlign: 'top', paddingLeft: '8px' }}>
                  <Text
                    style={{
                      fontSize: '13px',
                      fontWeight: 700,
                      color: NAVY,
                      margin: '0 0 6px',
                      textTransform: 'uppercase' as const,
                      ...font,
                    }}
                  >
                    Tuesday
                    <br />
                    April 20
                  </Text>
                  <Text style={{ fontSize: '13px', color: DARK, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                    Breakfast and networking, 7:30 AM
                  </Text>
                  <Text style={{ fontSize: '13px', color: DARK, margin: '0 0 2px', lineHeight: '1.5', ...font }}>
                    Keynote and workshops
                  </Text>
                  <Text style={{ fontSize: '13px', color: DARK, margin: 0, lineHeight: '1.5', ...font }}>
                    Lunch and learn
                  </Text>
                </Column>
              </Row>
            </Section>
            <Section style={{ textAlign: 'center' as const, padding: '16px 0 0' }}>
              <Button
                href={`${SITE}/agenda`}
                className='sps-btn sps-btn-deep'
                style={{
                  backgroundColor: DEEP,
                  color: '#ffffff',
                  padding: '10px 24px',
                  borderRadius: '6px',
                  fontSize: '13px',
                  fontWeight: 700,
                  textDecoration: 'none',
                  ...font,
                }}
              >
                View Agenda
              </Button>
            </Section>
          </Section>

          <Section style={{ padding: '20px 32px 0', textAlign: 'center' as const }}>
            <Text style={{ fontSize: '13px', color: MUTED, margin: 0, ...font }}>
              Add event to calendar:{' '}
              <Link href={calendars.google} style={{ color: NAVY, fontWeight: 600, textDecoration: 'underline', ...font }}>
                Google
              </Link>
              {' | '}
              <Link href={calendars.outlook} style={{ color: NAVY, fontWeight: 600, textDecoration: 'underline', ...font }}>
                Outlook
              </Link>
              {' | '}
              <Link href={calendars.yahoo} style={{ color: NAVY, fontWeight: 600, textDecoration: 'underline', ...font }}>
                Yahoo
              </Link>
            </Text>
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Hr style={{ borderColor: GRAY_BORDER, margin: 0 }} />
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Row>
              <Column style={{ width: '50%', verticalAlign: 'top', paddingRight: '12px' }}>
                <Text style={{ fontSize: '16px', fontWeight: 700, color: DARK, margin: '0 0 10px', ...font }}>
                  Hotel and Travel
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 16px', lineHeight: '1.6', ...font }}>
                  The James F. Martin Inn, on the Madren property, is holding a
                  room block for April 19 and 20. Rates and the booking link
                  are on the travel page. Greenville-Spartanburg (GSP) is about
                  an hour away, with Charlotte and Atlanta as longer options.
                </Text>
                <Button
                  href={`${SITE}/travel`}
                  className='sps-btn sps-btn-navy'
                  style={{
                    backgroundColor: NAVY,
                    color: '#ffffff',
                    padding: '10px 22px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    ...font,
                  }}
                >
                  Travel Details
                </Button>
              </Column>
              <Column style={{ width: '50%', verticalAlign: 'top', paddingLeft: '12px' }}>
                <Text style={{ fontSize: '16px', fontWeight: 700, color: DARK, margin: '0 0 10px', ...font }}>
                  The Summit
                </Text>
                <Text style={{ fontSize: '13px', color: MUTED, margin: '0 0 16px', lineHeight: '1.6', ...font }}>
                  April 19 is the cocktail reception. April 20 is the one-day
                  summit at the Madren Conference Center at Clemson University.
                  All times are Eastern.
                </Text>
                <Button
                  href={dashboardUrl}
                  className='sps-btn sps-btn-navy'
                  style={{
                    backgroundColor: NAVY,
                    color: '#ffffff',
                    padding: '10px 22px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: 700,
                    textDecoration: 'none',
                    ...font,
                  }}
                >
                  View Dashboard
                </Button>
              </Column>
            </Row>
          </Section>

          <Section style={{ padding: '28px 32px 0' }}>
            <Hr style={{ borderColor: GRAY_BORDER, margin: '0 0 24px' }} />
            <Text style={{ fontSize: '16px', fontWeight: 700, color: DARK, margin: '0 0 10px', ...font }}>
              Registration Cancellation
            </Text>
            <Text style={{ fontSize: '13px', color: MUTED, margin: 0, lineHeight: '1.6', ...font }}>
              If your plans change, contact{' '}
              <Link href={`mailto:${CONTACT_EMAIL}`} style={{ color: NAVY, textDecoration: 'underline' }}>
                {CONTACT_EMAIL}
              </Link>{' '}
              so we can keep the room count accurate.
            </Text>
          </Section>

          <Section
            className='sps-footer'
            bgcolor='#15345e'
            style={{
              backgroundColor: NAVY,
              padding: '32px',
              marginTop: '32px',
              textAlign: 'center' as const,
            }}
          >
            <Text className='sps-on-dark' style={{ fontSize: '22px', fontWeight: 700, color: '#ffffff', margin: '0 0 12px', ...font }}>
              We&apos;ll see you in Clemson.
            </Text>
            <Text className='sps-on-dark' style={{ fontSize: '13px', color: '#ffffff', margin: '0 0 4px', lineHeight: '1.6', ...font }}>
              For event details, open your{' '}
              <Link className='sps-gold' href={dashboardUrl} style={{ color: GOLD, fontWeight: 700, textDecoration: 'underline' }}>
                registrant dashboard
              </Link>
              .
            </Text>
            <Text className='sps-on-dark' style={{ fontSize: '13px', color: '#ffffff', margin: 0, lineHeight: '1.6', ...font }}>
              Questions? Contact{' '}
              <Link className='sps-gold' href={`mailto:${CONTACT_EMAIL}`} style={{ color: GOLD, fontWeight: 700, textDecoration: 'underline' }}>
                {CONTACT_EMAIL}
              </Link>
              .
            </Text>
          </Section>

          <Section style={{ padding: '16px 32px' }}>
            <Row>
              <Column style={{ verticalAlign: 'middle' }}>
                <Img
                  src='https://packschool.s3.us-east-1.amazonaws.com/ps-square150x.png'
                  width='28'
                  height='28'
                  alt='The Packaging School'
                  style={{ display: 'inline-block' }}
                />
              </Column>
              <Column style={{ textAlign: 'right' as const, verticalAlign: 'middle' }}>
                <Link href='https://www.packagingschool.com' style={{ textDecoration: 'none' }}>
                  <Text
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: NAVY,
                      textTransform: 'uppercase' as const,
                      letterSpacing: '0.5px',
                      margin: 0,
                      ...font,
                    }}
                  >
                    Powered by PackagingSchool.com
                  </Text>
                </Link>
              </Column>
            </Row>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default SpsApprovalEmail;
