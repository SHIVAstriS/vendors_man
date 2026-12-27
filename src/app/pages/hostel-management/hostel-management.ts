import {
  Component,
  AfterViewInit,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';

interface DashboardStat {
  label: string;
  value: string;
  change: string;
  icon: string;
  color: string;
}

interface Activity {
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface WorkflowItem {
  number: string;
  title: string;
  description: string;
  icon: string;
}

interface FeatureItem {
  title: string;
  description: string;
  icon: string;
  color: string;
}

interface TourStep {
  number: string;
  title: string;
  description: string;
  icon: string;
  details: string[];
}

@Component({
  selector: 'app-hostel-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hostel-management.html',
  styleUrls: [
    './hostel-management.scss',
    './hostel-management-responsive.scss'
  ]
})
export class HostelManagement implements AfterViewInit, OnDestroy {

  mobileMenuOpen = false;
  tourOpen = false;
  activeTourStep = 0;

  private revealObserver?: IntersectionObserver;

  dashboardStats: DashboardStat[] = [
    {
      label: 'Total Residents',
      value: '248',
      change: '+12 this month',
      icon: 'fa-solid fa-users',
      color: 'purple'
    },
    {
      label: 'Available Rooms',
      value: '32',
      change: 'Across all blocks',
      icon: 'fa-solid fa-bed',
      color: 'blue'
    },
    {
      label: 'Fee Collection',
      value: '₹8.4L',
      change: 'This academic year',
      icon: 'fa-solid fa-wallet',
      color: 'orange'
    },
    {
      label: 'Attendance',
      value: '96.8%',
      change: 'Overall attendance',
      icon: 'fa-solid fa-calendar-check',
      color: 'green'
    }
  ];

  activities: Activity[] = [
    {
      title: 'New resident registered',
      description: 'Arun Kumar · Block A · A-204',
      icon: 'fa-solid fa-user-plus',
      color: 'purple'
    },
    {
      title: 'Fee payment received',
      description: '₹8,000 received · HST-1002',
      icon: 'fa-solid fa-indian-rupee-sign',
      color: 'green'
    },
    {
      title: 'Maintenance request',
      description: 'Block B · B-112 · Electrical',
      icon: 'fa-solid fa-screwdriver-wrench',
      color: 'orange'
    }
  ];

  workflow: WorkflowItem[] = [
    {
      number: '01',
      title: 'Register residents',
      description: 'Keep resident profiles, personal details and documents organised in one place.',
      icon: 'fa-solid fa-user-plus'
    },
    {
      number: '02',
      title: 'Allocate rooms',
      description: 'Manage blocks, room availability and bed allocation without confusion.',
      icon: 'fa-solid fa-bed'
    },
    {
      number: '03',
      title: 'Track operations',
      description: 'Monitor fees, attendance, complaints, visitors and everyday activities.',
      icon: 'fa-solid fa-chart-line'
    },
    {
      number: '04',
      title: 'View reports',
      description: 'Understand hostel performance through clear records and useful insights.',
      icon: 'fa-solid fa-chart-pie'
    }
  ];

  features: FeatureItem[] = [
    {
      title: 'Resident Management',
      description: 'Manage resident profiles, personal information, documents and stay details.',
      icon: 'fa-solid fa-users',
      color: 'purple'
    },
    {
      title: 'Room & Block Management',
      description: 'Organise blocks, rooms, bed capacity and availability with ease.',
      icon: 'fa-solid fa-building',
      color: 'blue'
    },
    {
      title: 'Fee Management',
      description: 'Track payments, pending dues, receipts and fee records in one place.',
      icon: 'fa-solid fa-wallet',
      color: 'orange'
    },
    {
      title: 'Attendance Tracking',
      description: 'Maintain daily attendance records and monitor resident presence.',
      icon: 'fa-solid fa-calendar-check',
      color: 'green'
    },
    {
      title: 'Complaints & Requests',
      description: 'Receive, organise and follow up on maintenance and resident requests.',
      icon: 'fa-solid fa-comments',
      color: 'pink'
    },
    {
      title: 'Visitor Management',
      description: 'Maintain visitor records and keep track of hostel entry activity.',
      icon: 'fa-solid fa-id-card',
      color: 'cyan'
    },
    {
      title: 'Leave & Pass Management',
      description: 'Manage leave requests, approvals and resident movement records.',
      icon: 'fa-solid fa-clipboard-check',
      color: 'yellow'
    },
    {
      title: 'Reports & Insights',
      description: 'Get a clearer view of occupancy, collections and hostel operations.',
      icon: 'fa-solid fa-chart-column',
      color: 'indigo'
    }
  ];

  roomBlocks = [
    {
      block: 'BLOCK A',
      room: 'A-204',
      beds: 3,
      occupied: 2,
      percentage: 67,
      color: '#7653bd'
    },
    {
      block: 'BLOCK B',
      room: 'B-112',
      beds: 3,
      occupied: 1,
      percentage: 33,
      color: '#438acb'
    },
    {
      block: 'BLOCK C',
      room: 'C-301',
      beds: 3,
      occupied: 3,
      percentage: 100,
      color: '#e9823c'
    }
  ];

  tourSteps: TourStep[] = [
    {
      number: '01',
      title: 'Your hostel at a glance',
      description: 'Get a clear overview of your hostel operations from one central dashboard.',
      icon: 'fa-solid fa-chart-line',
      details: [
        'View total residents and room availability.',
        'Monitor fee collection and attendance.',
        'See recent hostel activities.'
      ]
    },
    {
      number: '02',
      title: 'Residents and rooms, organised',
      description: 'Manage resident records and room allocation without switching between spreadsheets.',
      icon: 'fa-solid fa-users',
      details: [
        'Maintain complete resident profiles.',
        'Organise blocks, rooms and beds.',
        'Track room occupancy and availability.'
      ]
    },
    {
      number: '03',
      title: 'Stay on top of payments',
      description: 'Keep fee records and attendance information easy to access and understand.',
      icon: 'fa-solid fa-wallet',
      details: [
        'Track paid and pending fees.',
        'Maintain payment history.',
        'Monitor daily attendance.'
      ]
    },
    {
      number: '04',
      title: 'Everyday operations, simplified',
      description: 'Bring daily hostel activities together and make important information easier to find.',
      icon: 'fa-solid fa-clipboard-check',
      details: [
        'Manage complaints and requests.',
        'Maintain visitor and leave records.',
        'Review reports and hostel activity.'
      ]
    }
  ];

  get currentTourStep(): TourStep {
    return this.tourSteps[this.activeTourStep];
  }

  ngAfterViewInit(): void {
    this.initializeScrollAnimations();
  }

  private initializeScrollAnimations(): void {
    if (typeof IntersectionObserver === 'undefined') {
      document.querySelectorAll('[data-reveal]').forEach(element => {
        element.classList.add('is-visible');
      });
      return;
    }

    this.revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.revealObserver?.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -45px 0px'
      }
    );

    document.querySelectorAll('[data-reveal]').forEach(element => {
      this.revealObserver?.observe(element);
    });
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
  }

  openTour(): void {
    this.tourOpen = true;
    this.activeTourStep = 0;
    this.mobileMenuOpen = false;
    document.body.style.overflow = 'hidden';
  }

  closeTour(): void {
    this.tourOpen = false;
    document.body.style.overflow = '';
  }

  nextTourStep(): void {
    if (this.activeTourStep < this.tourSteps.length - 1) {
      this.activeTourStep++;
    } else {
      this.closeTour();
    }
  }

  previousTourStep(): void {
    if (this.activeTourStep > 0) {
      this.activeTourStep--;
    }
  }

  goToTourStep(index: number): void {
    this.activeTourStep = index;
  }

  scrollToSection(sectionId: string): void {
    this.closeMobileMenu();

    document.getElementById(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }

  ngOnDestroy(): void {
    this.revealObserver?.disconnect();
    document.body.style.overflow = '';
  }
}