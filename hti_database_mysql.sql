-- HTI Academia MariaDB / MySQL 100% Compatible Dump
-- Target: MariaDB 10.x / MySQL 8.0+ (InfinityFree / phpMyAdmin)
SET FOREIGN_KEY_CHECKS=0;
SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
SET NAMES utf8mb4;

-- --------------------------------------------------------
-- Table structure for `migrations`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `migrations`;
CREATE TABLE `migrations` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `migration` VARCHAR(255) NOT NULL,
  `batch` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `migrations` (7 rows)
INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
  (1, '0001_01_01_000000_create_users_table', 1),
  (2, '0001_01_01_000001_create_cache_table', 1),
  (3, '0001_01_01_000002_create_jobs_table', 1),
  (4, '2026_01_01_000003_create_hti_complete_system_tables', 2),
  (5, '2026_11_13_110515_create_personal_access_tokens_table', 3),
  (6, '2026_11_13_183000_create_hti_expanded_systems_tables', 4),
  (7, '2026_11_19_190000_create_hti_attendance_and_leaves_tables', 5);

-- --------------------------------------------------------
-- Table structure for `users`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `users`;
CREATE TABLE `users` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `email_verified_at` DATETIME NULL,
  `password` VARCHAR(255) NOT NULL,
  `remember_token` VARCHAR(255) NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  `role` VARCHAR(255) NOT NULL DEFAULT 'student',
  `phone` VARCHAR(255) NULL,
  `avatar` VARCHAR(255) NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `users` (9 rows)
INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`, `role`, `phone`, `avatar`) VALUES
  (1, 'إدارة المعهد التكنولوجي العالي', 'admin@hightech.edu.eg', NULL, '$2y$12$trcwSlCUIhQGjAXd6LNzfu.wDzP0NBaqQPOi4ZxZ/OmvpeCbpJA7G', NULL, '2026-11-13 11:02:47', '2026-11-13 11:02:47', 'admin', '01200249762', NULL),
  (2, 'أحمد محمود حسن إبراهيم', 'student@hightech.edu.eg', NULL, '$2y$12$XfFU8rmi6jv0b99YIqNKvOhaqJpMmGLibGhOFCt1iaKSFrPgDzch6', NULL, '2026-11-13 11:02:47', '2026-11-13 11:02:47', 'student', '01029337792', NULL),
  (3, 'د. محمد عبد الرحمن خليل', 'staff@hightech.edu.eg', NULL, '$2y$12$deJi8747Sb8xAM0GXuIKCubwLS.DFhwGzwK7oUAuuSNuJ/EIiJOlS', NULL, '2026-11-13 13:25:12', '2026-11-13 13:25:12', 'staff', '01123456789', NULL),
  (4, 'د. محمد عبد الرحمن خليل', 'doctor@hightech.edu.eg', NULL, '$2y$12$BZks67J0kyyB6tYXRZzeXuwCdajNDj5O/9WLwZLjwIuABH9J.7WLO', NULL, '2026-11-13 13:51:07', '2026-11-20 13:25:08', 'staff', NULL, NULL),
  (5, 'أ. عزت فاروق منصور (شؤون الطلاب)', 'affairs@hightech.edu.eg', NULL, '$2y$12$A8hbhy6UpBwm8IxyZ5vnK.OkMdBKJ0RdfY.bRwgENmYTYNfxLqAay', NULL, '2026-11-13 13:51:08', '2026-11-20 13:25:09', 'staff', NULL, NULL),
  (6, 'أ. أميرة عادل سليمان (الخزينة والحسابات)', 'finance@hightech.edu.eg', NULL, '$2y$12$Zk2HgAWgGrsx6AoK34HJXuhkUCniuiC4M6W81rMAzZCYwqIR05m0i', NULL, '2026-11-13 13:51:08', '2026-11-20 13:25:10', 'staff', NULL, NULL),
  (7, 'م. نورهان خالد رضوان (المعامل وIT)', 'it@hightech.edu.eg', NULL, '$2y$12$Kc8E57JsSoJVBpeGG5GBBu.MUX.cXaxdKB6rM.KbSFWgMI6r7MBCG', NULL, '2026-11-13 13:51:09', '2026-11-20 13:25:11', 'staff', NULL, NULL),
  (8, 'كابتن تامر الشريف (رعاية الشباب)', 'youth@hightech.edu.eg', NULL, '$2y$12$.OQJlX4gVVC.PBY.n04bFO9EVNXpRRcHiCnmVJuWySYUxWZy9O6MK', NULL, '2026-11-13 13:51:09', '2026-11-20 13:25:12', 'staff', NULL, NULL),
  (9, 'أ. محمود عبد الشافي (الموارد البشرية HR)', 'hr@hightech.edu.eg', NULL, '$2y$12$IldDhAbRZYP60WXvC.wqM.pIGRTT2Kz6CK5ljAAkcPmvHC.cOBqwm', NULL, '2026-11-13 13:51:09', '2026-11-20 13:25:13', 'staff', NULL, NULL);

-- --------------------------------------------------------
-- Table structure for `password_reset_tokens`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `password_reset_tokens`;
CREATE TABLE `password_reset_tokens` (
  `email` VARCHAR(255) NOT NULL,
  `token` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NULL,
  PRIMARY KEY (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `sessions`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `sessions`;
CREATE TABLE `sessions` (
  `id` VARCHAR(255) NOT NULL,
  `user_id` INT NULL,
  `ip_address` VARCHAR(255) NULL,
  `user_agent` TEXT NULL,
  `payload` TEXT NOT NULL,
  `last_activity` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `sessions` (3 rows)
INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
  ('U8oxnVK2fWJLfMcjgBghqnKxqNwtCxL2XK6ASKMZ', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.26100.9711', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiYmRnZEhCWFJHU24xV1dDeUlVbzRoM282RjV1S0dYcWpvMTg2cHp0YiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1794568394),
  ('xxnCVTP3XP6PurTNo4D34xPDPSqz98Fj6cjjJ8Gx', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.26100.9711', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiQ2tpd2hzS3o4eVgwaThXNEZjUFZTVWJOamYzRnB2c3d5bVRVZHdPZiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6NTA6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9hcGkvdjEvdHJlYXN1cnkvdHJhbnNhY3Rpb25zIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319fQ==', 1794587794),
  ('FIs9wh7qOXaPnk5BZmFrTEiG5oRQPFdbnqWs7vf6', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.26100.9711', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiMUVHcGdoQk9STTljRkQ5Y1lBeE1UVm9oZjc2SzV1RXZMbEJuc2lXSCI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6NDI6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9hcGkvYXR0ZW5kYW5jZS9zdGF0cyI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1795180956);

-- --------------------------------------------------------
-- Table structure for `cache`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `cache`;
CREATE TABLE `cache` (
  `key` VARCHAR(255) NOT NULL,
  `value` TEXT NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `cache` (2 rows)
INSERT INTO `cache` (`key`, `value`, `expiration`) VALUES
  ('5c785c036466adea360111aa28563bfd556b5fba:timer', 'i:1795194710;', 1795194710),
  ('5c785c036466adea360111aa28563bfd556b5fba', 'i:1;', 1795194710);

-- --------------------------------------------------------
-- Table structure for `cache_locks`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `cache_locks`;
CREATE TABLE `cache_locks` (
  `key` VARCHAR(255) NOT NULL,
  `owner` VARCHAR(255) NOT NULL,
  `expiration` INT NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `jobs`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `jobs`;
CREATE TABLE `jobs` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `queue` VARCHAR(255) NOT NULL,
  `payload` TEXT NOT NULL,
  `attempts` INT NOT NULL,
  `reserved_at` INT NULL,
  `available_at` INT NOT NULL,
  `created_at` INT NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `job_batches`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `job_batches`;
CREATE TABLE `job_batches` (
  `id` VARCHAR(255) NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `total_jobs` INT NOT NULL,
  `pending_jobs` INT NOT NULL,
  `failed_jobs` INT NOT NULL,
  `failed_job_ids` TEXT NOT NULL,
  `options` TEXT NULL,
  `cancelled_at` INT NULL,
  `created_at` INT NOT NULL,
  `finished_at` INT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `failed_jobs`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `failed_jobs`;
CREATE TABLE `failed_jobs` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `uuid` VARCHAR(255) NOT NULL,
  `connection` TEXT NOT NULL,
  `queue` TEXT NOT NULL,
  `payload` TEXT NOT NULL,
  `exception` TEXT NOT NULL,
  `failed_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------
-- Table structure for `departments`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `departments`;
CREATE TABLE `departments` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `name_en` VARCHAR(255) NULL,
  `code` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `description` TEXT NOT NULL,
  `study_system` VARCHAR(255) NOT NULL DEFAULT '4 سنوات (2 + 2) مرحلة أولى دبلوم تكنولوجي ثم بكالوريوس تكنولوجي',
  `career_fields` TEXT NULL,
  `degree` VARCHAR(255) NOT NULL DEFAULT 'درجة البكالوريوس التكنولوجي في التخصص',
  `icon` VARCHAR(255) NULL,
  `image` VARCHAR(255) NULL,
  `is_active` VARCHAR(255) NOT NULL DEFAULT '1',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `departments` (4 rows)
INSERT INTO `departments` (`id`, `name`, `name_en`, `code`, `slug`, `description`, `study_system`, `career_fields`, `degree`, `icon`, `image`, `is_active`, `created_at`, `updated_at`) VALUES
  (1, 'نظم وشبكات الحاسبات - تخصص برمجة', 'Computer Systems & Networks - Software Engineering', 'CS-PROG', 'programming', 'يهدف التخصص إلى إعداد مهندسين تكنولوجيين ومطورين قادرين على تحليل وتصميم وبرمجة الأنظمة الذكية وتطبيقات الويب والموبايل والأنظمة السحابية والذكاء الاصطناعي لتلبية متطلبات كبرى شركات التكنولوجيا العالمية.', '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي متقدم، ومرحلة ثانية بكالوريوس تكنولوجي معتمد من وزارة التعليم العالي والمجلس الأعلى للجامعات ويتبع نقابة التكنولوجيين.', 'مطور برمجيات متكامل (Full Stack Developer)، مهندس برمجيات، مهندس ذكاء اصطناعي، مطور تطبيقات الهواتف الذكية، مهندس قواعد بيانات وحوسبة سحابية.', 'درجة البكالوريوس في التكنولوجيا - تخصص برمجة الحاسبات', 'Code2', '/assets/images/dept_programming.png', 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (2, 'نظم وشبكات الحاسبات - تخصص شبكات', 'Computer Systems & Networks - Networking & Cybersecurity', 'CS-NET', 'networks', 'يركز التخصص على تأهيل الطلاب لإدارة البنية التحتية للشبكات المتقدمة، تأمين البيانات والأنظمة السيبرانية، بناء مراكز البيانات وإدارة خوادم السحابة وحماية الشبكات المؤسسية من التهديدات والاختراقات.', '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.', 'مهندس شبكات وبنية تحتية (Network Engineer)، محلل أمن سيبراني (SOC Analyst)، مهندس حوسبة سحابية (Cloud Architect)، مدير خوادم ونظم (SysAdmin).', 'درجة البكالوريوس في التكنولوجيا - تخصص نظم وشبكات', 'Network', '/assets/images/dept_networking.png', 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (3, 'طاقة جديدة ومتجددة «الطاقة الشمسية وطاقة الرياح»', 'Renewable Energy - Solar & Wind Technologies', 'ENG-RENEW', 'renewable-energy', 'تخصص المستقبل الذي يلبي التحول العالمي نحو الطاقة النظيفة والمستدامة. يتعلم الطالب تصميم وتركيب وتشغيل وصيانة محطات الطاقة الشمسية ومزارع توربينات الرياح وأنظمة تخزين الطاقة الذكية.', '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.', 'مهندس محطات طاقة شمسية، مهندس أنظمة توربينات الرياح، استشاري كفاءة الطاقة، مهندس تشغيل وصيانة شبكات الطاقة المستدامة.', 'درجة البكالوريوس في التكنولوجيا - تخصص طاقة جديدة ومتجددة', 'SunMedium', '/assets/images/dept_renewable.png', 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (4, 'الميكاترونكس', 'Mechatronics & Industrial Automation', 'ENG-MECH', 'mechatronics', 'مزيج فريد يجمع بين الهندسة الميكانيكية والإلكترونيات وأنظمة التحكم الآلي المبرمج (PLC) والذكاء الاصطناعي والروبوتات الصناعية، لتطوير أحدث خطوط الإنتاج والأنظمة الذاتية.', '4 سنوات بنظام (2 + 2)؛ مرحلة أولى دبلوم تكنولوجي، ومرحلة ثانية بكالوريوس تكنولوجي.', 'مهندس أتمتة صناعية وروبوتات، مهندس تحكم آلي (PLC & SCADA)، مهندس تصميم وتصنيع ذكي، مهندس صيانة أنظمة كهروميكانيكية متطورة.', 'درجة البكالوريوس في التكنولوجيا - تخصص الميكاترونكس', 'Cpu', '/assets/images/dept_mechatronics.png', 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47');

-- --------------------------------------------------------
-- Table structure for `courses`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `courses`;
CREATE TABLE `courses` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `title_en` VARCHAR(255) NULL,
  `code` VARCHAR(255) NULL,
  `department_id` INT NULL,
  `type` VARCHAR(255) NOT NULL DEFAULT 'academic',
  `academic_year` INT NULL,
  `semester` INT NULL,
  `credit_hours` INT NOT NULL DEFAULT '3',
  `duration_hours` INT NULL,
  `instructor_name` VARCHAR(255) NULL,
  `description` TEXT NULL,
  `topics` TEXT NULL,
  `image` VARCHAR(255) NULL,
  `price` NUMERIC NOT NULL DEFAULT '0',
  `is_active` VARCHAR(255) NOT NULL DEFAULT '1',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `courses` (7 rows)
INSERT INTO `courses` (`id`, `title`, `title_en`, `code`, `department_id`, `type`, `academic_year`, `semester`, `credit_hours`, `duration_hours`, `instructor_name`, `description`, `topics`, `image`, `price`, `is_active`, `created_at`, `updated_at`) VALUES
  (1, 'تصميم وبرمجة تطبيقات الويب المتكاملة', 'Full-Stack Web Development', 'TRN-WEB-01', 1, 'training_unit', NULL, NULL, 3, 60, 'م. إسلام أحمد', 'دورة شاملة تغطي بناء واجهات المستخدم التفاعلية باستخدام React، وبناء الواجهات الخلفية وقواعد البيانات وإدارة الـ API واحتراف معايير الأمان والنشر على السحابة.', '["HTML5 \\/ CSS3 \\/ Tailwind","Modern JavaScript (ES6+)","React 19 & Component Architecture","RESTful APIs & Authentication","Database Design & Deployment"]', '/assets/courses/web_course.jpg', 1800, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (2, 'الذكاء الاصطناعي وتعلم الآلة', 'Artificial Intelligence & Machine Learning', 'TRN-AI-02', 1, 'training_unit', NULL, NULL, 3, 50, 'د. محمود السيد', 'تطبيقات عملية على خوارزميات الذكاء الاصطناعي، الشبكات العصبية العميقة، معالجة اللغات الطبيعية ورؤية الحاسوب وبناء نماذج الذكاء الاصطناعي التوليدي.', '["Python for Data Science","Supervised & Unsupervised Learning","Deep Neural Networks (TensorFlow\\/PyTorch)","Computer Vision & NLP","Deploying AI Models"]', '/assets/courses/ai_course.jpg', 2200, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (3, 'البرمجة بلغة بايثون من الصفر للاحتراف', 'Python Programming Masterclass', 'TRN-PY-03', 1, 'training_unit', NULL, NULL, 3, 45, 'م. طارق علي', 'تأسيس برمجي قوي بأساليب البرمجة كائنية التوجه (OOP)، والتعامل مع البيانات والملفات والـ Web Scraping وأتمتة المهام المكتبية والهندسية.', '["Python Basics & Data Structures","Object-Oriented Programming (OOP)","Working with Files & APIs","Web Scraping & Automation","Final Practical Projects"]', '/assets/courses/python_course.jpg', 1400, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (4, 'الرخصة الدولية لقيادة الحاسب الآلي (ICDL)', 'International Computer Driving License (ICDL)', 'TRN-ICDL-04', NULL, 'training_unit', NULL, NULL, 3, 36, 'أ. هبة مصطفى', 'التأهيل الكامل لاجتياز الاختبارات الدولية المعتمدة لبرامج الأوفيس ونظم التشغيل والتعامل الآمن مع الإنترنت والأمن السيبراني للأفراد.', '["Computer & Online Essentials","Word Processing (Word)","Spreadsheets (Excel)","Presentations (PowerPoint)","Cyber Safety"]', '/assets/courses/icdl.jpg', 950, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (5, 'هندسة البرمجيات وتصميم النظم', NULL, 'CS-301', 1, 'academic', 3, 1, 3, NULL, 'د. خالد رضوان', 'مفاهيم دورة حياة تطوير البرمجيات، النماذج الرشيقة (Agile/Scrum)، وتصميم معمارية البرمجيات الحديثة.', NULL, NULL, 0, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (6, 'تطوير تطبيقات الويب والسحابية', NULL, 'CS-303', 1, 'academic', 3, 1, 4, NULL, 'د. حسام الدين عبد الرحيم', 'بناء وتطوير تطبيقات الويب السحابية واستخدام الحاويات المتقدمة والخدمات المصغرة.', NULL, NULL, 0, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (7, 'قواعد البيانات المتقدمة وإدارتها', NULL, 'CS-305', 1, 'academic', 3, 1, 3, NULL, 'د. رانيا فهمي', 'تصميم وبناء قواعد البيانات العلائقية وغير العلائقية وتحسين أداء الاستعلامات والأمان.', NULL, NULL, 0, 1, '2026-11-13 11:02:47', '2026-11-13 11:02:47');

-- --------------------------------------------------------
-- Table structure for `students`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `students`;
CREATE TABLE `students` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `user_id` INT NULL,
  `student_code` VARCHAR(255) NOT NULL,
  `national_id` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) NOT NULL,
  `parent_phone` VARCHAR(255) NULL,
  `email` VARCHAR(255) NULL,
  `gender` VARCHAR(255) NOT NULL DEFAULT 'ذكر',
  `department_id` INT NOT NULL,
  `academic_year` INT NOT NULL DEFAULT '1',
  `academic_phase` VARCHAR(255) NOT NULL DEFAULT 'الدبلوم التكنولوجي',
  `gpa` NUMERIC NOT NULL DEFAULT '3',
  `total_credit_hours` INT NOT NULL DEFAULT '32',
  `status` VARCHAR(255) NOT NULL DEFAULT 'منتظم',
  `address` VARCHAR(255) NULL,
  `avatar` VARCHAR(255) NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `students` (3 rows)
INSERT INTO `students` (`id`, `user_id`, `student_code`, `national_id`, `full_name`, `phone`, `parent_phone`, `email`, `gender`, `department_id`, `academic_year`, `academic_phase`, `gpa`, `total_credit_hours`, `status`, `address`, `avatar`, `created_at`, `updated_at`) VALUES
  (1, 2, '202410101', '30305142201948', 'أحمد محمود حسن إبراهيم', '01029337792', '01223456789', 'student@hightech.edu.eg', 'ذكر', 1, 3, 'البكالوريوس التكنولوجي', 3.78, 74, 'منتظم', 'بني سويف - شارع عبد السلام عارف', NULL, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (2, NULL, '202410102', '30308222201412', 'سارة كمال مصطفى أحمد', '01145678901', '01098765432', 'sara.kamal@hightech.edu.eg', 'أنثى', 2, 2, 'الدبلوم التكنولوجي', 3.92, 48, 'منتظم', 'بني سويف - ببا', NULL, '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (3, NULL, '202410103', '30301152203387', 'يوسف محمد عبد الفتاح سالم', '01551234567', '01234567812', 'youssef.mohamed@hightech.edu.eg', 'ذكر', 4, 4, 'البكالوريوس التكنولوجي', 3.65, 112, 'منتظم', 'بني سويف - الفشن', NULL, '2026-11-13 11:02:47', '2026-11-13 11:02:47');

-- --------------------------------------------------------
-- Table structure for `grades`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `grades`;
CREATE TABLE `grades` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `student_id` INT NOT NULL,
  `course_id` INT NULL,
  `course_name` VARCHAR(255) NOT NULL,
  `course_code` VARCHAR(255) NULL,
  `semester` VARCHAR(255) NOT NULL DEFAULT 'الفصل الدراسي الأول',
  `academic_year` VARCHAR(255) NOT NULL DEFAULT '2026/2027',
  `credit_hours` INT NOT NULL DEFAULT '3',
  `midterm_grade` NUMERIC NOT NULL DEFAULT '0',
  `practical_grade` NUMERIC NOT NULL DEFAULT '0',
  `final_grade` NUMERIC NOT NULL DEFAULT '0',
  `total_score` NUMERIC NOT NULL DEFAULT '0',
  `letter_grade` VARCHAR(255) NOT NULL DEFAULT 'B',
  `gpa_points` NUMERIC NOT NULL DEFAULT '3',
  `status` VARCHAR(255) NOT NULL DEFAULT 'ناجح',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `grades` (4 rows)
INSERT INTO `grades` (`id`, `student_id`, `course_id`, `course_name`, `course_code`, `semester`, `academic_year`, `credit_hours`, `midterm_grade`, `practical_grade`, `final_grade`, `total_score`, `letter_grade`, `gpa_points`, `status`, `created_at`, `updated_at`) VALUES
  (1, 1, 5, 'هندسة البرمجيات وتصميم النظم', 'CS-301', 'الفصل الدراسي الأول', '2026/2027', 3, 19, 28.5, 47, 94.5, 'A', 3.85, 'ناجح (ممتاز)', '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (2, 1, 6, 'تطوير تطبيقات الويب والسحابية', 'CS-303', 'الفصل الدراسي الأول', '2026/2027', 4, 20, 29, 49, 98, 'A+', 4, 'ناجح (امتياز مع مرتبة الشرف)', '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (3, 1, 7, 'قواعد البيانات المتقدمة وإدارتها', 'CS-305', 'الفصل الدراسي الأول', '2026/2027', 3, 18, 27, 44, 89, 'A-', 3.7, 'ناجح (جيد جداً مرتفع)', '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (4, 1, NULL, 'الذكاء الاصطناعي وشبكات الأعصاب', 'CS-307', 'الفصل الدراسي الأول', '2026/2027', 3, 17.5, 28, 46, 91.5, 'A', 3.85, 'ناجح (ممتاز)', '2026-11-13 11:02:47', '2026-11-13 11:02:47');

-- --------------------------------------------------------
-- Table structure for `schedules`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `schedules`;
CREATE TABLE `schedules` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `department_id` INT NOT NULL,
  `academic_year` INT NOT NULL DEFAULT '1',
  `day_of_week` VARCHAR(255) NOT NULL,
  `time_slot` VARCHAR(255) NOT NULL,
  `subject_name` VARCHAR(255) NOT NULL,
  `type` VARCHAR(255) NOT NULL DEFAULT 'محاضرة نظرية',
  `instructor_name` VARCHAR(255) NOT NULL,
  `hall_or_lab` VARCHAR(255) NOT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `schedules` (4 rows)
INSERT INTO `schedules` (`id`, `department_id`, `academic_year`, `day_of_week`, `time_slot`, `subject_name`, `type`, `instructor_name`, `hall_or_lab`, `created_at`, `updated_at`) VALUES
  (1, 1, 3, 'السبت', '09:00 ص - 11:00 ص', 'هندسة البرمجيات وتصميم النظم', 'محاضرة نظرية', 'د. خالد رضوان', 'مدرج الدكتور رجاء عبد الفتاح (1)', '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (2, 1, 3, 'السبت', '11:30 ص - 01:30 م', 'تطوير تطبيقات الويب والسحابية', 'معمل عملي تطبيقي', 'د. حسام الدين / م. إسلام', 'معمل حاسبات متقدم (3)', '2026-11-13 11:02:47', '2026-11-13 11:02:47'),
  (3, 1, 3, 'الأحد', '10:00 ص - 12:00 م', 'قواعد البيانات وإدارتها السحابية', 'محاضرة نظرية', 'د. رانيا فهمي', 'قاعة المؤتمرات (ب)', '2026-11-13 11:02:48', '2026-11-13 11:02:48'),
  (4, 1, 3, 'الإثنين', '09:00 ص - 12:00 م', 'مشروع التخرج التكنولوجي التطبيقي', 'ورشة عمل وتطبيق عملي', 'لجنة الإشراف الأكاديمي', 'مركز الابتكار وريادة الأعمال', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `admissions`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `admissions`;
CREATE TABLE `admissions` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `application_no` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `national_id` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) NOT NULL,
  `parent_phone` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NULL,
  `qualification` VARCHAR(255) NOT NULL,
  `total_score` NUMERIC NOT NULL,
  `percentage` NUMERIC NOT NULL,
  `first_choice_dept_id` INT NOT NULL,
  `second_choice_dept_id` INT NULL,
  `address` VARCHAR(255) NOT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'قيد المراجعة',
  `review_notes` TEXT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `admissions` (1 rows)
INSERT INTO `admissions` (`id`, `application_no`, `full_name`, `national_id`, `phone`, `parent_phone`, `email`, `qualification`, `total_score`, `percentage`, `first_choice_dept_id`, `second_choice_dept_id`, `address`, `status`, `review_notes`, `created_at`, `updated_at`) VALUES
  (1, 'HTI-APP-2026-001', 'محمد حسام عبد العزيز علي', '30401122209841', '01011223344', '01222334455', 'mohamed.hossam@gmail.com', 'ثانوية عامة - علمي رياضة', 324.5, 79.15, 1, 2, 'بني سويف - شارع الجمهورية', 'مقبول نهائياً', 'تم استيفاء جميع الأوراق واعتماد القيد', '2026-11-13 11:02:48', '2026-11-13 11:32:59');

-- --------------------------------------------------------
-- Table structure for `news`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `news`;
CREATE TABLE `news` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `slug` VARCHAR(255) NOT NULL,
  `summary` TEXT NULL,
  `content` TEXT NOT NULL,
  `category` VARCHAR(255) NOT NULL DEFAULT 'أخبار المعهد',
  `image` VARCHAR(255) NULL,
  `views` INT NOT NULL DEFAULT '0',
  `is_pinned` VARCHAR(255) NOT NULL DEFAULT '0',
  `published_at` DATETIME NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `news` (3 rows)
INSERT INTO `news` (`id`, `title`, `slug`, `summary`, `content`, `category`, `image`, `views`, `is_pinned`, `published_at`, `created_at`, `updated_at`) VALUES
  (1, 'سوق العمل مش مستنيك بعد التخرج… إحنا بنجهزك له من أول يوم 🎯', 'career-readiness-hti', 'برامج تدريبية متطورة وشراكات مع كبرى الشركات التكنولوجية لتأهيل طلاب المعهد التكنولوجي العالي لسوق العمل المحلي والإقليمي.', 'يعد المعهد التكنولوجي العالي في محافظة بني سويف، من المعاهد العليا الخاصة المعتمدة من وزارة التعليم العالي والمجلس الأعلى للجامعات بالقرار الوزاري رقم 1964 لسنة 2020. يضم المعهد 4 تخصصات تكنولوجية متقدمة تواكب الثورة الصناعية الرابعة (برمجة، شبكات، ميكاترونكس، طاقة شمسية ورياح). نركز على التعليم التكنولوجي التطبيقي بنسبة 60% عملي في المعامل والورش المتطورة مع تدريب صيفي ميداني في كبريات الشركات الصناعية والتكنولوجية بمصر.', 'أخبار المعهد', '/assets/news/news1.jpg', 1420, 1, '2026-11-11 11:02:48', '2026-11-13 11:02:48', '2026-11-13 11:02:48'),
  (2, '🎓✨ من أجمل لحظات التخرج… دفعة الدكتور رجاء عبد الفتاح!', 'graduation-ceremony-2026', 'احتفالية كبرى بتخريج دفعة جديدة من حملة البكالوريوس التكنولوجي في البرمجة والشبكات والميكاترونكس والطاقة المتجددة.', 'شهد المعهد التكنولوجي العالي ببني سويف احتفالاً بهيجاً بتخرج دفعة الدكتور رجاء عبد الفتاح، بحضور قيادات التعليم العالي والمجلس الأعلى للجامعات ونقابة التكنولوجيين ونخبة من رجال الصناعة وأولياء أمور الطلاب المتفوقين. تم تكريم أوائل الخريجين وتقديم فرص توظيف ومنح تدريبية مباشرة من الشركات الراعية لملتقى التوظيف السنوي.', 'التخرج والتوظيف', '/assets/news/news2.jpg', 2850, 1, '2026-11-07 11:02:48', '2026-11-13 11:02:48', '2026-11-13 11:02:48'),
  (3, '🏆 انطلاق الموسم الجديد من مسابقة "انطلاقة" لدعم الابتكار والبحث العلمي', 'entlaqa-competition-innovation', 'وحدة الابتكار والبحث العلمي تعلن فتح باب التقدم لمشروعات الطلاب الابتكارية بجوائز مالية ودعم لتسجيل براءات الاختراع.', 'أعلنت وحدة الابتكار والبحث العلمي بالمعهد التكنولوجي العالي ببني سويف عن إطلاق الموسم الرابع من مسابقة "انطلاقة"، بهدف دعم الابتكار وتمكين الشباب من تحويل أفكارهم البحثية إلى مشروعات حقيقية تخدم المجتمع وتدعم خطة الدولة للتنمية المستدامة ورؤية مصر 2030، بمشاركة مشاريع في مجالات الطاقة النظيفة والروبوتات والذكاء الاصطناعي.', 'ابتكار ومسابقات', '/assets/news/news3.jpg', 980, 0, '2026-11-01 11:02:48', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `careers`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `careers`;
CREATE TABLE `careers` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `department` VARCHAR(255) NULL,
  `job_type` VARCHAR(255) NOT NULL DEFAULT 'دوام كامل',
  `category` VARCHAR(255) NOT NULL DEFAULT 'هيئة تدريس',
  `description` TEXT NULL,
  `requirements` TEXT NOT NULL,
  `vacancies_count` INT NOT NULL DEFAULT '1',
  `is_open` VARCHAR(255) NOT NULL DEFAULT '1',
  `deadline` DATE NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `careers` (2 rows)
INSERT INTO `careers` (`id`, `title`, `department`, `job_type`, `category`, `description`, `requirements`, `vacancies_count`, `is_open`, `deadline`, `created_at`, `updated_at`) VALUES
  (1, 'أعضاء هيئة تدريس - دكتوراه هندسة قسم ميكاترونكس', 'الميكاترونكس', 'دوام كامل', 'هيئة تدريس', 'مطلوب عدد (2) عضو هيئة تدريس حاصل على درجة الدكتوراه في الهندسة الميكانيكية أو الميكاترونكس أو التحكم الآلي من إحدى الجامعات المصرية أو المعادلة.', '1. الحصول على درجة الدكتوراه في التخصص.\n2. نشر أبحاث علمية في مجلات محكمة دولياً.\n3. خبرة في التدريس الجامعي وتجهيز المعامل.\n4. إجادة اللغة الإنجليزية والحاسب الآلي.', 2, 1, '2027-01-13 11:02:48', '2026-11-13 11:02:48', '2026-11-13 11:02:48'),
  (2, 'مدرس مساعد / معيد - تخصص نظم وشبكات وبرمجة الحاسبات', 'نظم وشبكات الحاسبات', 'دوام كامل', 'هيئة معاونة', 'مطلوب أعضاء هيئة معاونة حاصلين على بكالوريوس هندسة الحاسبات أو علوم الحاسب بتقدير عام جيد جداً على الأقل.', '1. تقدير تراكمي لا يقل عن جيد جداً.\n2. إتقان لغات البرمجة (Python, Java, C++, JavaScript) وأطر العمل الحديثة.\n3. شهادات مهنية في الشبكات (CCNA/CCNP) أو الأمن السيبراني تعتبر ميزة إضافية.', 3, 1, '2026-12-13 11:02:48', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `contact_messages`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `contact_messages`;
CREATE TABLE `contact_messages` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `name` VARCHAR(255) NOT NULL,
  `email` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(255) NOT NULL,
  `subject` VARCHAR(255) NOT NULL,
  `message` TEXT NOT NULL,
  `is_read` VARCHAR(255) NOT NULL DEFAULT '0',
  `reply` TEXT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `contact_messages` (1 rows)
INSERT INTO `contact_messages` (`id`, `name`, `email`, `phone`, `subject`, `message`, `is_read`, `reply`, `created_at`, `updated_at`) VALUES
  (1, 'سامح إبراهيم الجمال', 'sameh.gamal@gmail.com', '01066778899', 'استفسار عن قبول التحويلات من المعاهد الفنية الصناعية', 'السلام عليكم، أنا خريج معهد فني صناعي تخصص شبكات بتقدير جيد جدا، هل يمكنني التحويل للمعهد التكنولوجي العالي واستكمال دراسة البكالوريوس؟ وما هي الأوراق المطلوبة؟', 1, 'وعليكم السلام ورحمة الله وبركاته، نعم يقبل المعهد خريجي المعاهد الفنية الصناعية للالتحاق بالمرحلة الثانية للحصول على درجة البكالوريوس التكنولوجي بعد إجراء المقاصة العلمية. يرجى إحضار بيان الدرجات والمحتوى العلمي والشهادة إلى مقر شؤون الطلاب ببني سويف.', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `student_fees`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `student_fees`;
CREATE TABLE `student_fees` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `student_id` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `academic_year` VARCHAR(255) NOT NULL,
  `semester` VARCHAR(255) NOT NULL,
  `total_amount` NUMERIC NOT NULL,
  `paid_amount` NUMERIC NOT NULL DEFAULT '0',
  `remaining_amount` NUMERIC NOT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'مستحق',
  `due_date` DATE NULL,
  `payment_reference` VARCHAR(255) NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `student_fees` (2 rows)
INSERT INTO `student_fees` (`id`, `student_id`, `title`, `academic_year`, `semester`, `total_amount`, `paid_amount`, `remaining_amount`, `status`, `due_date`, `payment_reference`, `created_at`, `updated_at`) VALUES
  (1, 1, 'مصروفات الفصل الدراسي الأول 2026/2027', '2026/2027', 'الفصل الدراسي الأول', 8500, 8500, 0, 'مدفوع بالكامل', '2026-10-13 11:02:48', 'FEE-PAY-2026-8812', '2026-11-13 11:02:48', '2026-11-13 11:02:48'),
  (2, 1, 'مصروفات الفصل الدراسي الثاني 2026/2027', '2026/2027', 'الفصل الدراسي الثاني', 8500, 4250, 4250, 'مدفوع جزئياً', '2027-01-13 11:02:48', 'FEE-PAY-2027-1049', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `document_requests`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `document_requests`;
CREATE TABLE `document_requests` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `student_id` INT NOT NULL,
  `request_type` VARCHAR(255) NOT NULL,
  `notes` TEXT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'قيد المراجعة',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `document_requests` (1 rows)
INSERT INTO `document_requests` (`id`, `student_id`, `request_type`, `notes`, `status`, `created_at`, `updated_at`) VALUES
  (1, 1, 'إفادة قيد موجهة إلى منطقة التجنيد', 'مطلوبة للتأجيل العسكري السنوي لعام 2026', 'جاهز للاستلام من شؤون الطلاب', '2026-11-13 11:02:48', '2026-11-13 11:02:48');

-- --------------------------------------------------------
-- Table structure for `personal_access_tokens`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `personal_access_tokens`;
CREATE TABLE `personal_access_tokens` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `tokenable_type` VARCHAR(255) NOT NULL,
  `tokenable_id` INT NOT NULL,
  `name` TEXT NOT NULL,
  `token` VARCHAR(255) NOT NULL,
  `abilities` TEXT NULL,
  `last_used_at` DATETIME NULL,
  `expires_at` DATETIME NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `personal_access_tokens` (23 rows)
INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
  (1, 'App\\Models\\User', 2, 'auth-token', 'a8a3ff352402d47b181b517ec1187b6e6f5701fec43b9626ab3e1303adf9f694', '["*"]', NULL, NULL, '2026-11-13 11:05:24', '2026-11-13 11:05:24'),
  (2, 'App\\Models\\User', 1, 'auth-token', '5d1edccb5ee3b5a737a0fd9e8aac1f2e63bb706b17e5d9cd6ff2275f4e1a7f82', '["*"]', NULL, NULL, '2026-11-13 11:05:33', '2026-11-13 11:05:33'),
  (3, 'App\\Models\\User', 1, 'auth-token', '25cb13fa027b005a6fd73b8639bca03a4158bde359578233d69550bb8b97cfca', '["*"]', NULL, NULL, '2026-11-13 11:17:44', '2026-11-13 11:17:44'),
  (4, 'App\\Models\\User', 1, 'auth-token', '7031bf058ba18e8fe72844b32340c6e941379beae6a7e65216adb7ae35a1924a', '["*"]', NULL, NULL, '2026-11-13 12:18:18', '2026-11-13 12:18:18'),
  (5, 'App\\Models\\User', 1, 'auth-token', '23fd338a5342bb481bbc862e9684059d742e34af9da3bfb4df2d17da6cc0aa6f', '["*"]', NULL, NULL, '2026-11-13 12:38:48', '2026-11-13 12:38:48'),
  (6, 'App\\Models\\User', 2, 'auth-token', '981853409d9db5a678ef00640809422fbf14e553ad6bfd6b7fa19e8d6d7fa737', '["*"]', NULL, NULL, '2026-11-13 13:01:39', '2026-11-13 13:01:39'),
  (7, 'App\\Models\\User', 3, 'auth-token', '445a3033ea4f8d15afe514c9dfe21d4486dd6c85c60524f68c30894e14ed92e3', '["*"]', NULL, NULL, '2026-11-13 13:25:38', '2026-11-13 13:25:38'),
  (8, 'App\\Models\\User', 3, 'auth-token', '79ac63c21fa3292f59be7164c4882dd130088c1792f390ae3f8ba1aa1d162e98', '["*"]', NULL, NULL, '2026-11-13 13:40:03', '2026-11-13 13:40:03'),
  (9, 'App\\Models\\User', 1, 'auth-token', '62482593fdb1043559a735eb56d4d36cd1db286b6eaf0e11a9a55ea110e799e6', '["*"]', NULL, NULL, '2026-11-13 13:40:50', '2026-11-13 13:40:50'),
  (10, 'App\\Models\\User', 5, 'auth-token', '62afee60f3f55f798731c8caa6d03d1537e6d112eb9e9108e54f9857a0c1dd6f', '["*"]', NULL, NULL, '2026-11-13 13:54:36', '2026-11-13 13:54:36'),
  (11, 'App\\Models\\User', 8, 'auth-token', 'e943d3446179c6164ba6249e2c28eb89bd8cfaf7cd114ae0efa6bb71f466e9e1', '["*"]', NULL, NULL, '2026-11-13 14:42:16', '2026-11-13 14:42:16'),
  (12, 'App\\Models\\User', 9, 'auth-token', '96457669a82ebb4af9872c2d9848fbd7e30cf7ebcfa730db005364f31eae8781', '["*"]', NULL, NULL, '2026-11-13 15:28:39', '2026-11-13 15:28:39'),
  (13, 'App\\Models\\User', 4, 'auth-token', '4144222e9c02dabbf9f752ee154ea3758a0af30193b0e69590155d4a4786b0b4', '["*"]', NULL, NULL, '2026-11-13 16:23:26', '2026-11-13 16:23:26'),
  (14, 'App\\Models\\User', 2, 'auth-token', '0465e0e82203c9fb796e38c002f13e565d0d1605aaa1efaeb7fcc8d18cc4ff69', '["*"]', NULL, NULL, '2026-11-13 16:23:34', '2026-11-13 16:23:34'),
  (15, 'App\\Models\\User', 7, 'auth-token', 'd7ec920ab6996fd58930f4c0a7a9b5caa97817127fed56134a24c7205c84e36a', '["*"]', NULL, NULL, '2026-11-13 18:02:52', '2026-11-13 18:02:52'),
  (16, 'App\\Models\\User', 5, 'auth-token', 'b2368acfda4dc39c61d9c2f537e19dd7c6dd71a431fb12bc185db18194829c4b', '["*"]', NULL, NULL, '2026-11-20 00:32:33', '2026-11-20 00:32:33'),
  (17, 'App\\Models\\User', 1, 'auth-token', 'c49869fd1039d64b05f26b4ca4b5f2c75bb58f346d10e5e748aa34f9397d4d74', '["*"]', NULL, NULL, '2026-11-20 00:33:06', '2026-11-20 00:33:06'),
  (18, 'App\\Models\\User', 4, 'auth-token', '5ea5f8c81cdd4a77175044a0f0be7ba909f22fea2222080b764fe1d48230bbdf', '["*"]', NULL, NULL, '2026-11-20 00:34:33', '2026-11-20 00:34:33'),
  (19, 'App\\Models\\User', 2, 'auth-token', '69db33d119a25f47b9a8511dd07397139a80e860f5c79413e9dccabff2de5d78', '["*"]', NULL, NULL, '2026-11-20 13:38:37', '2026-11-20 13:38:37'),
  (20, 'App\\Models\\User', 4, 'auth-token', '9aefe5070b4682ba70630b19d00a0f3de6012e1f017e5445346b0e7a2c83e69b', '["*"]', NULL, NULL, '2026-11-20 13:38:43', '2026-11-20 13:38:43'),
  (21, 'App\\Models\\User', 6, 'auth-token', 'dff30c956afc3fc729174ffbc310227d5b27c3c365f23994429c7aba44a946a4', '["*"]', NULL, NULL, '2026-11-20 13:38:44', '2026-11-20 13:38:44'),
  (22, 'App\\Models\\User', 5, 'auth-token', '16acf1256bd6f036667204347cc49fd2158196d02be8dfe7d67baebf11ac8366', '["*"]', NULL, NULL, '2026-11-20 13:38:47', '2026-11-20 13:38:47'),
  (23, 'App\\Models\\User', 2, 'auth-token', 'c0b8b2d332e03bd9e0994b8b66a6a890c40c0fcfecf341b49ed889b310c7a43a', '["*"]', NULL, NULL, '2026-11-20 17:10:51', '2026-11-20 17:10:51');

-- --------------------------------------------------------
-- Table structure for `graduation_projects`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `graduation_projects`;
CREATE TABLE `graduation_projects` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `project_code` VARCHAR(255) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `department_id` INT NULL,
  `department_name` VARCHAR(255) NOT NULL DEFAULT 'نظم وشبكات الحاسبات',
  `supervisor_name` VARCHAR(255) NOT NULL,
  `team_name` VARCHAR(255) NOT NULL DEFAULT 'فريق التخرج',
  `leader_name` VARCHAR(255) NOT NULL,
  `academic_year` VARCHAR(255) NOT NULL DEFAULT '2026 - 2027',
  `status` VARCHAR(255) NOT NULL DEFAULT 'معتمد ومقبول',
  `progress` INT NOT NULL DEFAULT '10',
  `abstract` TEXT NULL,
  `problem_statement` TEXT NULL,
  `tags` TEXT NULL,
  `grade` INT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `graduation_projects` (4 rows)
INSERT INTO `graduation_projects` (`id`, `project_code`, `title`, `department_id`, `department_name`, `supervisor_name`, `team_name`, `leader_name`, `academic_year`, `status`, `progress`, `abstract`, `problem_statement`, `tags`, `grade`, `created_at`, `updated_at`) VALUES
  (1, 'GP-026', 'نبض — منصة ذكية لدعم الإرشاد الأكاديمي والتحصيل الدراسي', NULL, 'نظم وشبكات الحاسبات (تخصص برمجة)', 'أ.د. أحمد حسن مصطفى', 'فريق نبض (4 أعضاء)', 'مريم أحمد محمود', '2026 - 2027', 'تعديلات مطلوبة', 35, 'منصة تعتمد على خوارزميات الذكاء الاصطناعي لتحليل مسار الطالب الأكاديمي، التنبؤ بحالات التعثر قبل وقوعها، واقتراح مقررات دراسية متوازنة.', 'تشتت السجلات الأكاديمية وصعوبة متابعة المرشد الأكاديمي لمئات الطلاب يدوياً.', '["AI","React","FastAPI","Advising"]', NULL, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 'GP-014', 'روبوت مكافحة الحرائق الذكي بالرؤية الحاسوبية والـ IoT', NULL, 'الميكاترونكس والأتمتة الصناعية', 'د. سامح عبد العظيم', 'فريق إنقاذ (5 أعضاء)', 'يوسف مصطفى إبراهيم', '2026 - 2027', 'معتمد ومقبول', 60, 'روبوت مجنزر مزود بكاميرات حرارية ومستشعرات غازات للكشف المبكر عن الحرائق داخل المنشآت الصناعية ببني سويف وإخمادها ذاتياً بنظام ضخ موجه.', 'خطورة تدخل رجال الإطفاء في حوادث تسرب الغاز والمواد الكيميائية بالمصانع.', '["Robotics","Computer Vision","PLC","ROS"]', 94, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (3, 'GP-031', 'منظومة التتبع المزدوج والتبريد الآلي للألواح الكهروضوئية', NULL, 'طاقة جديدة ومتجددة (شمسية ورياح)', 'د. سارة محمود مصطفى', 'فريق شمس المستقبل (4 أعضاء)', 'مريم خالد رضوان', '2026 - 2027', 'معتمد ومقبول', 50, 'محطة طاقة شمسية مصغرة بمحركات سيرفو لتتبع مسار الشمس بدقة 2-Axis مع نظام رش مائي متقطع يخفض حرارة الألواح بنسبة 18% ويزيد الكفاءة.', 'انخفاض كفاءة الألواح الشمسية مع الارتفاع الشديد في درجات الحرارة بصعيد مصر.', '["Solar PV","IoT Sensors","Dual Axis"]', 91, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (4, 'GP-009', 'درع سيبراني ذكي لكشف الاختراقات بهياكل الـ Zero Trust', NULL, 'نظم وشبكات الحاسبات (تخصص شبكات)', 'أ.د. محمد عبد الرحمن خليل', 'فريق CyberShield (4 أعضاء)', 'عمر طارق عبد العزيز', '2026 - 2027', 'معتمد ومقبول', 45, 'نظام حماية لشبكات المؤسسات الصناعية يحلل حركة الحزم عبر الـ Deep Packet Inspection ويكتشف الهجمات المستحدثة بنماذج تعلم الآلة الموزعة.', 'تزايد الهجمات السيبرانية على خطوط الإنتاج والشبكات الصناعية الحساسة.', '["Cybersecurity","Zero Trust","Snort"]', 88, '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `project_tasks`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `project_tasks`;
CREATE TABLE `project_tasks` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `project_id` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `column` VARCHAR(255) NOT NULL DEFAULT 'todo',
  `assigned_to` VARCHAR(255) NULL,
  `due_date` VARCHAR(255) NULL,
  `priority` VARCHAR(255) NOT NULL DEFAULT 'متوسطة',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `project_tasks` (4 rows)
INSERT INTO `project_tasks` (`id`, `project_id`, `title`, `column`, `assigned_to`, `due_date`, `priority`, `created_at`, `updated_at`) VALUES
  (1, 1, 'توثيق مصادر البيانات وموافقة الاستخدام', 'todo', 'عمر خالد', '2024-10-21', 'عالية', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 1, 'إعداد واجهات النموذج الأولي على Figma', 'todo', 'يوسف علي', '2024-10-22', 'متوسطة', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (3, 1, 'تحديث نطاق المقترح وفصل التوصيات الآلية', 'in_progress', 'مريم أحمد', '2024-10-19', 'عاجلة', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (4, 1, 'تحديد المشكلة الفنية ودراسة الجدوى', 'done', 'مريم أحمد', '2024-10-15', 'مكتمل', '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `project_deliverables`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `project_deliverables`;
CREATE TABLE `project_deliverables` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `project_id` INT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `version` VARCHAR(255) NOT NULL DEFAULT 'V1.0',
  `file_path` VARCHAR(255) NULL,
  `file_size` VARCHAR(255) NOT NULL DEFAULT '2.5 MB',
  `status` VARCHAR(255) NOT NULL DEFAULT 'بانتظار مراجعة المشرف',
  `submitted_at` DATETIME NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `project_deliverables` (2 rows)
INSERT INTO `project_deliverables` (`id`, `project_id`, `title`, `version`, `file_path`, `file_size`, `status`, `submitted_at`, `created_at`, `updated_at`) VALUES
  (1, 1, 'وثيقة المتطلبات الهندسية والمقترح المعدل (Nabd_Proposal_V2.pdf)', 'V2.0', NULL, '3.4 MB', 'بانتظار مراجعة المشرف', '2026-11-13 16:28:48', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 1, 'اتفاقية الفريق ومخطط جانت الزمني (Team_Charter.pdf)', 'V1.0', NULL, '850 KB', 'معتمد ومقبول', '2026-11-08 16:28:48', '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `project_messages`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `project_messages`;
CREATE TABLE `project_messages` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `project_id` INT NOT NULL,
  `sender_name` VARCHAR(255) NOT NULL,
  `sender_role` VARCHAR(255) NOT NULL DEFAULT 'طالب',
  `message` TEXT NOT NULL,
  `is_supervisor` VARCHAR(255) NOT NULL DEFAULT '0',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `project_messages` (1 rows)
INSERT INTO `project_messages` (`id`, `project_id`, `sender_name`, `sender_role`, `message`, `is_supervisor`, `created_at`, `updated_at`) VALUES
  (1, 1, 'أ.د. أحمد حسن مصطفى', 'المشرف الأكاديمي', 'صباح الخير فريق نبض. فكرة المنصة ممتازة وتخدم العملية التعليمية، لكن مطلوب توضيح حدود دور المرشد الأكاديمي ومصدر البيانات المعتمد قبل الاعتماد النهائي.', 1, '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `library_books`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `library_books`;
CREATE TABLE `library_books` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `author` VARCHAR(255) NOT NULL,
  `department_id` INT NULL,
  `department_name` VARCHAR(255) NOT NULL DEFAULT 'عام',
  `category` VARCHAR(255) NOT NULL DEFAULT 'مقررات دراسية',
  `academic_year` VARCHAR(255) NULL,
  `file_size` VARCHAR(255) NOT NULL DEFAULT '5.2 MB',
  `downloads_count` INT NOT NULL DEFAULT '0',
  `summary` TEXT NULL,
  `cover_image` VARCHAR(255) NULL,
  `download_url` VARCHAR(255) NULL,
  `is_featured` VARCHAR(255) NOT NULL DEFAULT '0',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `library_books` (6 rows)
INSERT INTO `library_books` (`id`, `title`, `author`, `department_id`, `department_name`, `category`, `academic_year`, `file_size`, `downloads_count`, `summary`, `cover_image`, `download_url`, `is_featured`, `created_at`, `updated_at`) VALUES
  (1, 'هندسة البرمجيات وتطوير النظم السحابية المتكاملة', 'أ.د. محمد عبد الرحمن خليل', NULL, 'نظم وشبكات الحاسبات', 'مقررات دراسية', 'الفرقة الثالثة', '12.4 MB', 385, 'مرجع هندسي شامل يغطي منهجيات Agile والـ DevOps وتصميم الواجهات البرمجية REST APIs مع دراسات حالة تطبيقية.', NULL, NULL, 1, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 'برمجة المتحكمات الدقيقة والـ PLC في البيئات الصناعية', 'د. سامح عبد العظيم & م. أحمد جمال', NULL, 'الميكاترونكس والأتمتة الصناعية', 'مقررات دراسية', 'الفرقة الثانية', '18.2 MB', 420, 'كتاب تطبيقي لمعامل المعهد يشرح برمجة Siemens S7-1200 وحساسات المصانع ودوائر الهيدروليك والنيوماتيك.', NULL, NULL, 1, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (3, 'توليد الطاقة الشمسية وتصميم محطات الـ PV المركزية', 'د. سارة محمود مصطفى', NULL, 'طاقة جديدة ومتجددة', 'مقررات دراسية', 'الفرقة الثالثة', '15.6 MB', 290, 'دليل مهندس الطاقة المتجددة في حساب الإشعاع الشمسي، اختيار الإنفرترات، والمحاكاة ببرنامج PVsyst.', NULL, NULL, 1, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (4, 'أمن الشبكات واختبار الاختراق السيبراني (Ethical Hacking)', 'م. نورهان خالد رضوان', NULL, 'نظم وشبكات الحاسبات', 'مذكرات', 'الفرقة الرابعة', '8.9 MB', 512, 'مذكرة معملية لتطبيقات أمن الشبكات، إعداد جدران الحماية، وكشف الثغرات بأدوات Kali Linux وWireshark.', NULL, NULL, 1, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (5, 'رسالة تخرج: نظام المراقبة الذكية لخطوط نقل الطاقة بالدرونز', 'م. أحمد علاء الدين (دفعة 2024)', NULL, 'الميكاترونكس والأتمتة الصناعية', 'رسائل تخرج', 'مشروع تخرج ممتاز', '24.1 MB', 175, 'مشروع التخرج الحائز على جائزة انطلاقة لعام 2024 في الفحص الآلي لكابلات الجهد العالي بواسطة طائرات مسيرة.', NULL, NULL, 0, '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (6, 'بحث علمي: خوارزمية ذكية لجدولة الأحمال بمزارع الرياح المصرية', 'فريق بحوث الطاقة المتجددة بالمعهد', NULL, 'طاقة جديدة ومتجددة', 'أبحاث علمية', 'مجلة IEEE 2025', '4.2 MB', 140, 'ورقة بحثية منشورة دولياً حول تحسين استقرار الشبكة الموحدة وربط مزارع رياح خليج السويس وبني سويف.', NULL, NULL, 0, '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `official_verifications`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `official_verifications`;
CREATE TABLE `official_verifications` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `verification_code` VARCHAR(255) NOT NULL,
  `student_code` VARCHAR(255) NOT NULL,
  `student_name` VARCHAR(255) NOT NULL,
  `national_id` VARCHAR(255) NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `academic_year` VARCHAR(255) NOT NULL DEFAULT 'الفرقة الثالثة',
  `doc_type` VARCHAR(255) NOT NULL,
  `issue_date` DATE NOT NULL,
  `valid_until` DATE NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'معتمد وسارٍ',
  `dean_name` VARCHAR(255) NOT NULL DEFAULT 'أ.د. حسام الشيمي',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `official_verifications` (4 rows)
INSERT INTO `official_verifications` (`id`, `verification_code`, `student_code`, `student_name`, `national_id`, `department_name`, `academic_year`, `doc_type`, `issue_date`, `valid_until`, `status`, `dean_name`, `created_at`, `updated_at`) VALUES
  (1, 'HTI-BNS-VERIFY-202410101', '202410101', 'أحمد محمود حسن إبراهيم', '30305142201934', 'نظم وشبكات الحاسبات - تخصص برمجة', 'الفرقة الثالثة', 'إفادة قيد رسمية موجهة إلى إدارة التجنيد والتعبئة (نموذج 2 جند)', '2024-11-12', '2025-11-12', 'معتمد وسارٍ وموثق رسمياً', 'أ.د. حسام الشيمي', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 'HTI-BNS-VERIFY-202410102', '202410102', 'سارة علي عبد الله عثمان', '30308221800422', 'نظم وشبكات الحاسبات - تخصص شبكات', 'الفرقة الثالثة', 'بيان درجات وسجل أكاديمي كامل معتمد (GPA: 3.78)', '2024-11-10', '2025-11-10', 'معتمد وسارٍ وموثق رسمياً', 'أ.د. حسام الشيمي', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (3, 'HTI-BNS-VERIFY-202410103', '202410103', 'يوسف مصطفى إبراهيم أحمد', '30401152203119', 'الميكاترونكس والأتمتة الصناعية', 'الفرقة الثانية', 'شهادة حسن سير وسلوك موجهة لوزارة التعليم العالي', '2024-11-08', '2025-11-08', 'معتمد وسارٍ وموثق رسمياً', 'أ.د. حسام الشيمي', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (4, 'HTI-BNS-VERIFY-202410104', '202410104', 'مريم خالد رضوان محمود', '30502182200984', 'طاقة جديدة ومتجددة', 'الفرقة الأولى', 'إفادة تسجيل وتدريب ميداني صيفي معتمدة (مصنع تيتان)', '2024-11-05', '2025-11-05', 'معتمد وسارٍ وموثق رسمياً', 'أ.د. حسام الشيمي', '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `treasury_transactions`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `treasury_transactions`;
CREATE TABLE `treasury_transactions` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `receipt_no` VARCHAR(255) NOT NULL,
  `student_code` VARCHAR(255) NOT NULL,
  `student_name` VARCHAR(255) NOT NULL,
  `amount` NUMERIC NOT NULL,
  `payment_for` VARCHAR(255) NOT NULL,
  `payment_method` VARCHAR(255) NOT NULL DEFAULT 'نقدي بخزينة المعهد',
  `date` VARCHAR(255) NOT NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'مكتمل ومؤكد',
  `collected_by` VARCHAR(255) NOT NULL DEFAULT 'أميرة عادل سليمان',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `treasury_transactions` (4 rows)
INSERT INTO `treasury_transactions` (`id`, `receipt_no`, `student_code`, `student_name`, `amount`, `payment_for`, `payment_method`, `date`, `status`, `collected_by`, `created_at`, `updated_at`) VALUES
  (1, 'REC-2026-901', '202410101', 'أحمد محمود حسن إبراهيم', 6375, 'سداد القسط الثاني (الفصل الدراسي الأول)', 'دفع إلكتروني (فوري / فيزا)', '2024-11-12', 'مكتمل ومؤكد', 'أميرة عادل سليمان', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 'REC-2026-899', '202410102', 'سارة علي عبد الله عثمان', 12750, 'سداد كامل المصروفات السنوية للعام 2026/2027', 'توريد نقدي بخزينة المعهد', '2024-11-10', 'مكتمل ومؤكد', 'أميرة عادل سليمان', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (3, 'REC-2026-8764', '202410101', 'أحمد محمود', 5000, 'مصروفات دراسية', 'توريد نقدي بخزينة المعهد', '2026-11-20', 'مكتمل ومؤكد', 'أميرة عادل سليمان', '2026-11-20 17:06:27', '2026-11-20 17:06:27'),
  (4, 'REC-2026-5576', '202410101', 'أحمد محمود', 5000, 'مصروفات دراسية', 'توريد نقدي بخزينة المعهد', '2026-11-20', 'مكتمل ومؤكد', 'أميرة عادل سليمان', '2026-11-20 17:06:53', '2026-11-20 17:06:53');

-- --------------------------------------------------------
-- Table structure for `lab_tickets`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `lab_tickets`;
CREATE TABLE `lab_tickets` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `ticket_no` VARCHAR(255) NOT NULL,
  `lab_name` VARCHAR(255) NOT NULL,
  `title` VARCHAR(255) NOT NULL,
  `description` TEXT NULL,
  `reporter` VARCHAR(255) NOT NULL DEFAULT 'عضو هيئة تدريس',
  `priority` VARCHAR(255) NOT NULL DEFAULT 'متوسطة',
  `status` VARCHAR(255) NOT NULL DEFAULT 'قيد العمل',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `lab_tickets` (2 rows)
INSERT INTO `lab_tickets` (`id`, `ticket_no`, `lab_name`, `title`, `description`, `reporter`, `priority`, `status`, `created_at`, `updated_at`) VALUES
  (1, 'TKT-108', 'معمل الروبوتات والـ PLC والأتمتة', 'تحديث برمجيات Siemens TIA Portal على 25 جهازاً', 'تحديث حزم التشغيل وتثبيت مكتبات التحكم في حساسات المصانع.', 'م. أحمد جمال الدين', 'عالية', 'قيد العمل', '2026-11-13 16:28:48', '2026-11-13 16:28:48'),
  (2, 'TKT-107', 'معمل شبكات سيسكو وأمن المعلومات', 'استبدال سويتش شبكة 24 منفذ Gigabit Switch', 'تم استبدال الجهاز التالف واختبار الاتصال مع جميع أجهزة المعمل.', 'م. نورهان خالد رضوان', 'عاجلة', 'تم الحل', '2026-11-13 16:28:48', '2026-11-13 16:28:48');

-- --------------------------------------------------------
-- Table structure for `employee_profiles`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `employee_profiles`;
CREATE TABLE `employee_profiles` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `user_id` INT NULL,
  `employee_code` VARCHAR(255) NOT NULL,
  `full_name` VARCHAR(255) NOT NULL,
  `national_id` VARCHAR(255) NULL,
  `phone` VARCHAR(255) NULL,
  `email` VARCHAR(255) NULL,
  `job_title` VARCHAR(255) NOT NULL,
  `department_id` INT NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `role_category` VARCHAR(255) NOT NULL DEFAULT 'staff',
  `hire_date` DATE NULL,
  `annual_leave_balance` INT NOT NULL DEFAULT '21',
  `casual_leave_balance` INT NOT NULL DEFAULT '7',
  `sick_leave_balance` INT NOT NULL DEFAULT '30',
  `hourly_permissions_balance` INT NOT NULL DEFAULT '4',
  `qr_token` VARCHAR(255) NOT NULL,
  `is_active` VARCHAR(255) NOT NULL DEFAULT '1',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `employee_profiles` (9 rows)
INSERT INTO `employee_profiles` (`id`, `user_id`, `employee_code`, `full_name`, `national_id`, `phone`, `email`, `job_title`, `department_id`, `department_name`, `role_category`, `hire_date`, `annual_leave_balance`, `casual_leave_balance`, `sick_leave_balance`, `hourly_permissions_balance`, `qr_token`, `is_active`, `created_at`, `updated_at`) VALUES
  (1, NULL, 'HTI-EMP-001', 'أ.د. حسام الشيمي', '27005122200192', '01001122334', 'dean@hightech.edu.eg', 'عميد المعهد • أستاذ هندسة البرمجيات والذكاء الاصطناعي', NULL, 'عمادة المعهد والإدارة العليا', 'faculty', '2020-09-01', 28, 6, 30, 4, 'HTI-QR-EMP-001-DEAN-SECURE', 1, '2026-11-19 17:00:55', '2026-11-19 17:00:55'),
  (2, 4, 'HTI-EMP-002', 'أ.د. محمد عبد الرحمن خليل', '27503142200881', '01029337792', 'doctor@hightech.edu.eg', 'رئيس قسم نظم وشبكات الحاسبات', NULL, 'نظم وشبكات الحاسبات', 'faculty', '2020-10-01', 24, 5, 30, 3, 'HTI-QR-EMP-002-CSDEPT-HEAD', 1, '2026-11-19 17:00:55', '2026-11-20 13:25:08'),
  (3, NULL, 'HTI-EMP-003', 'د. سامح عبد العظيم إبراهيم', '28204192201452', '01223344556', 'sameh.azim@hightech.edu.eg', 'أستاذ مساعد • رئيس قسم الميكاترونكس', NULL, 'الميكاترونكس والأتمتة الصناعية', 'faculty', '2021-02-15', 21, 7, 30, 4, 'HTI-QR-EMP-003-MECH-HEAD', 1, '2026-11-19 17:00:55', '2026-11-19 17:00:55'),
  (4, NULL, 'HTI-EMP-004', 'د. سارة محمود مصطفى', '28608222201994', '01112233445', 'sara.mostafa@hightech.edu.eg', 'أستاذ مساعد • منسق قسم الطاقة الجديدة والمتجددة', NULL, 'طاقة جديدة ومتجددة', 'faculty', '2021-09-01', 20, 6, 30, 4, 'HTI-QR-EMP-004-ENERGY-COORD', 1, '2026-11-19 17:00:55', '2026-11-19 17:00:55'),
  (5, 7, 'HTI-EMP-005', 'م. نورهان خالد رضوان', '29509182202341', '01065432198', 'it@hightech.edu.eg', 'مهندسة المعامل المركزية وشبكات الحاسب', NULL, 'الإدارة الهندسية وتكنولوجيا المعلومات', 'engineer', '2022-01-10', 19, 4, 30, 2, 'HTI-QR-EMP-005-IT-LABS', 1, '2026-11-19 17:00:55', '2026-11-20 13:25:11'),
  (6, 5, 'HTI-EMP-006', 'أ. عزت فاروق منصور', '26811252200234', '01200249762', 'affairs@hightech.edu.eg', 'مدير عام شؤون التعليم والطلاب', NULL, 'إدارة شؤون الطلاب والامتحانات', 'staff', '2020-09-15', 26, 5, 30, 3, 'HTI-QR-EMP-006-STU-AFFAIRS', 1, '2026-11-19 17:00:55', '2026-11-20 13:25:09'),
  (7, 6, 'HTI-EMP-007', 'أ. أميرة عادل سليمان', '28906152201887', '01099887766', 'finance@hightech.edu.eg', 'رئيس قسم الخزينة والحسابات الجامعية', NULL, 'الإدارة المالية والخزينة', 'staff', '2021-04-01', 22, 6, 30, 4, 'HTI-QR-EMP-007-FINANCE-CASH', 1, '2026-11-19 17:00:55', '2026-11-20 13:25:10'),
  (8, 9, 'HTI-EMP-008', 'أ. محمود عبد الشافي حسان', '27412012200451', '01122339988', 'hr@hightech.edu.eg', 'مدير إدارة الموارد البشرية وشؤون العاملين', NULL, 'الموارد البشرية وشؤون العاملين HR', 'admin', '2020-09-01', 27, 7, 30, 4, 'HTI-QR-EMP-008-HR-DIRECTOR', 1, '2026-11-19 17:00:56', '2026-11-20 13:25:13'),
  (9, 8, 'HTI-EMP-009', 'كابتن تامر الشريف', '28407152201992', '01011223344', 'youth@hightech.edu.eg', 'مدير إدارة رعاية الشباب والأنشطة الطلابية', NULL, 'إدارة رعاية الشباب والأنشطة', 'staff', '2021-09-01', 21, 5, 30, 3, 'HTI-QR-EMP-009-YOUTH-CARE', 1, '2026-11-20 13:25:13', '2026-11-20 13:25:13');

-- --------------------------------------------------------
-- Table structure for `attendance_sessions`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `attendance_sessions`;
CREATE TABLE `attendance_sessions` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `session_code` VARCHAR(255) NOT NULL,
  `course_id` INT NULL,
  `course_title` VARCHAR(255) NOT NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `academic_year` VARCHAR(255) NOT NULL DEFAULT '2026/2027',
  `instructor_name` VARCHAR(255) NOT NULL,
  `hall_or_lab` VARCHAR(255) NOT NULL,
  `date` DATE NOT NULL,
  `time_slot` VARCHAR(255) NOT NULL,
  `dynamic_qr_token` VARCHAR(255) NOT NULL,
  `qr_expires_at` DATETIME NULL,
  `geofence_lat` NUMERIC NOT NULL DEFAULT '29.074412',
  `geofence_lng` NUMERIC NOT NULL DEFAULT '31.109845',
  `geofence_radius_meters` INT NOT NULL DEFAULT '400',
  `status` VARCHAR(255) NOT NULL DEFAULT 'active',
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `attendance_sessions` (3 rows)
INSERT INTO `attendance_sessions` (`id`, `session_code`, `course_id`, `course_title`, `department_name`, `academic_year`, `instructor_name`, `hall_or_lab`, `date`, `time_slot`, `dynamic_qr_token`, `qr_expires_at`, `geofence_lat`, `geofence_lng`, `geofence_radius_meters`, `status`, `created_at`, `updated_at`) VALUES
  (1, 'SES-2026-CS401-01', NULL, 'هندسة البرمجيات المتقدمة وتطوير النظم', 'نظم وشبكات الحاسبات (تخصص برمجة)', 'الفرقة الرابعة', 'أ.د. حسام الشيمي', 'مدرج د. رجاء عبد الفتاح (مدرج 1)', '2026-11-19 00:00:00', '09:00 - 11:00', 'HTI-DYNQR-LEC401-1795107656-SECURE', '2026-11-19 17:45:56', 29.074412, 31.109845, 400, 'active', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (2, 'SES-2026-NET302-02', NULL, 'تأمين الشبكات والتحليل الجنائي السيبراني', 'نظم وشبكات الحاسبات (تخصص شبكات)', 'الفرقة الثالثة', 'أ.د. محمد عبد الرحمن خليل', 'معمل سيسكو والشبكات المتقدمة (معمل 3)', '2026-11-19 00:00:00', '11:30 - 01:30', 'HTI-DYNQR-NET302-1795107656-SECURE', '2026-11-19 17:30:56', 29.074412, 31.109845, 400, 'active', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (3, 'SES-2026-MEC201-03', NULL, 'المتحكمات المنطقية القابلة للبرمجة (PLC & SCADA)', 'الميكاترونكس والأتمتة الصناعية', 'الفرقة الثانية', 'د. سامح عبد العظيم', 'معمل الروبوتات والأتمتة الصناعية', '2026-11-19 00:00:00', '01:30 - 03:30', 'HTI-DYNQR-MEC201-1795107656-SECURE', '2026-11-19 18:00:56', 29.074412, 31.109845, 400, 'active', '2026-11-19 17:00:56', '2026-11-19 17:00:56');

-- --------------------------------------------------------
-- Table structure for `student_attendances`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `student_attendances`;
CREATE TABLE `student_attendances` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `session_id` INT NOT NULL,
  `student_id` INT NULL,
  `student_code` VARCHAR(255) NOT NULL,
  `student_name` VARCHAR(255) NOT NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `scanned_at` DATETIME NOT NULL,
  `verification_method` VARCHAR(255) NOT NULL DEFAULT 'dynamic_qr',
  `status` VARCHAR(255) NOT NULL DEFAULT 'حاضر',
  `device_info` VARCHAR(255) NULL,
  `location_verified` VARCHAR(255) NOT NULL DEFAULT '1',
  `notes` TEXT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `student_attendances` (3 rows)
INSERT INTO `student_attendances` (`id`, `session_id`, `student_id`, `student_code`, `student_name`, `department_name`, `scanned_at`, `verification_method`, `status`, `device_info`, `location_verified`, `notes`, `created_at`, `updated_at`) VALUES
  (1, 1, 1, '202410101', 'أحمد محمود حسن إبراهيم', 'نظم وشبكات الحاسبات (تخصص برمجة)', '2026-11-19 16:42:56', 'dynamic_qr', 'غائب', 'Android / Chrome Mobile (HTI Student App)', 1, 'لم يتم تسجيل الحضور', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (2, 1, 2, '202410102', 'سارة كمال مصطفى أحمد', 'نظم وشبكات الحاسبات (تخصص برمجة)', '2026-11-19 16:50:56', 'student_card_scan', 'حاضر', 'Android / Chrome Mobile (HTI Student App)', 1, 'تم المسح بنجاح داخل قاعة المحاضرات', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (3, 1, 3, '202410103', 'يوسف محمد عبد الفتاح سالم', 'نظم وشبكات الحاسبات (تخصص برمجة)', '2026-11-19 16:34:56', 'dynamic_qr', 'حاضر', 'Android / Chrome Mobile (HTI Student App)', 1, 'تم المسح بنجاح داخل قاعة المحاضرات', '2026-11-19 17:00:56', '2026-11-19 17:00:56');

-- --------------------------------------------------------
-- Table structure for `staff_attendances`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `staff_attendances`;
CREATE TABLE `staff_attendances` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `employee_id` INT NOT NULL,
  `employee_code` VARCHAR(255) NOT NULL,
  `employee_name` VARCHAR(255) NOT NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `date` DATE NOT NULL,
  `clock_in` TIME NULL,
  `clock_out` TIME NULL,
  `total_work_minutes` INT NOT NULL DEFAULT '0',
  `tardiness_minutes` INT NOT NULL DEFAULT '0',
  `early_departure_minutes` INT NOT NULL DEFAULT '0',
  `status` VARCHAR(255) NOT NULL DEFAULT 'حاضر في الموعد',
  `clock_in_method` VARCHAR(255) NOT NULL DEFAULT 'qr_gate_kiosk',
  `clock_out_method` VARCHAR(255) NULL,
  `verified_ip` VARCHAR(255) NULL,
  `location_verified` VARCHAR(255) NOT NULL DEFAULT '1',
  `notes` TEXT NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `staff_attendances` (10 rows)
INSERT INTO `staff_attendances` (`id`, `employee_id`, `employee_code`, `employee_name`, `department_name`, `date`, `clock_in`, `clock_out`, `total_work_minutes`, `tardiness_minutes`, `early_departure_minutes`, `status`, `clock_in_method`, `clock_out_method`, `verified_ip`, `location_verified`, `notes`, `created_at`, `updated_at`) VALUES
  (1, 1, 'HTI-EMP-001', 'أ.د. حسام الشيمي', 'عمادة المعهد والإدارة العليا', '2026-11-19 00:00:00', '08:15:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_gate_kiosk', NULL, '192.168.1.10', 1, 'بصمة QR بوابة العمادة الرسمية', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (2, 2, 'HTI-EMP-002', 'أ.د. محمد عبد الرحمن خليل', 'نظم وشبكات الحاسبات', '2026-11-19 00:00:00', '08:28:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_mobile_scan', NULL, '192.168.1.45', 1, 'مسح QR نقطة قسم نظم وشبكات', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (3, 3, 'HTI-EMP-003', 'د. سامح عبد العظيم إبراهيم', 'الميكاترونكس والأتمتة الصناعية', '2026-11-19 00:00:00', '08:52:00', NULL, 0, 22, 0, 'حاضر متأخر', 'qr_gate_kiosk', NULL, '192.168.1.12', 1, 'تأخير 22 دقيقة عن موعد الحضور الرسمي 08:30', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (4, 4, 'HTI-EMP-004', 'د. سارة محمود مصطفى', 'طاقة جديدة ومتجددة', '2026-11-19 00:00:00', NULL, NULL, 0, 0, 0, 'مأمورية عمل', 'admin_override', NULL, NULL, 1, 'مأمورية معتمدة للإشراف على تدريب الطلاب الميداني بمحطة الكريمات للطاقة الشمسية', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (5, 5, 'HTI-EMP-005', 'م. نورهان خالد رضوان', 'الإدارة الهندسية وتكنولوجيا المعلومات', '2026-11-19 00:00:00', '08:20:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_gate_kiosk', NULL, '192.168.1.10', 1, 'بصمة QR بوابة المعامل المركزية', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (6, 6, 'HTI-EMP-006', 'أ. عزت فاروق منصور', 'إدارة شؤون الطلاب والامتحانات', '2026-11-19 00:00:00', '08:10:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_gate_kiosk', NULL, '192.168.1.10', 1, 'حضور مبكر لإصدار إفادات التجنيد والشهادات', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (7, 7, 'HTI-EMP-007', 'أ. أميرة عادل سليمان', 'الإدارة المالية والخزينة', '2026-11-19 00:00:00', '08:25:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_gate_kiosk', NULL, '192.168.1.10', 1, 'فتح خزن التحصيل اليومي', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (8, 8, 'HTI-EMP-008', 'أ. محمود عبد الشافي حسان', 'الموارد البشرية وشؤون العاملين HR', '2026-11-19 00:00:00', '08:05:00', NULL, 0, 0, 0, 'حاضر في الموعد', 'qr_gate_kiosk', NULL, '192.168.1.10', 1, 'الإشراف على منظومة البصمة الإلكترونية بالـ QR', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (9, 2, 'HTI-EMP-002', 'أ.د. محمد عبد الرحمن خليل', 'نظم وشبكات الحاسبات', '2026-11-19 00:00:00', '17:03:24', NULL, 0, -513.40629106667, 0, 'حاضر متأخر', 'qr_gate_kiosk', NULL, '127.0.0.1', 1, 'تم تسجيل الحضور عبر بوابة الـ QR المركزية (في الموعد الرسمي)', '2026-11-19 17:03:24', '2026-11-19 17:03:24'),
  (10, 1, 'HTI-EMP-001', 'أ.د. حسام الشيمي', 'عمادة المعهد والإدارة العليا', '2026-11-19 00:00:00', '17:15:37', NULL, 0, -525.6244168, 0, 'حاضر متأخر', 'qr_gate_kiosk', NULL, '127.0.0.1', 1, 'تم تسجيل الحضور عبر بوابة الـ QR المركزية (في الموعد الرسمي)', '2026-11-19 17:15:37', '2026-11-19 17:15:37');

-- --------------------------------------------------------
-- Table structure for `leave_requests`
-- --------------------------------------------------------
DROP TABLE IF EXISTS `leave_requests`;
CREATE TABLE `leave_requests` (
  `id` INT AUTO_INCREMENT NOT NULL,
  `request_no` VARCHAR(255) NOT NULL,
  `employee_id` INT NOT NULL,
  `employee_code` VARCHAR(255) NOT NULL,
  `employee_name` VARCHAR(255) NOT NULL,
  `department_name` VARCHAR(255) NOT NULL,
  `type` VARCHAR(255) NOT NULL,
  `start_date` DATE NOT NULL,
  `end_date` DATE NOT NULL,
  `days_count` INT NOT NULL DEFAULT '1',
  `hours_count` NUMERIC NULL,
  `reason` TEXT NOT NULL,
  `substitute_employee` VARCHAR(255) NULL,
  `attachment_url` VARCHAR(255) NULL,
  `status` VARCHAR(255) NOT NULL DEFAULT 'معلق',
  `reviewed_by` VARCHAR(255) NULL,
  `reviewer_notes` TEXT NULL,
  `action_date` DATETIME NULL,
  `created_at` DATETIME NULL,
  `updated_at` DATETIME NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dumping data for table `leave_requests` (4 rows)
INSERT INTO `leave_requests` (`id`, `request_no`, `employee_id`, `employee_code`, `employee_name`, `department_name`, `type`, `start_date`, `end_date`, `days_count`, `hours_count`, `reason`, `substitute_employee`, `attachment_url`, `status`, `reviewed_by`, `reviewer_notes`, `action_date`, `created_at`, `updated_at`) VALUES
  (1, 'LR-2026-0038', 2, 'HTI-EMP-002', 'أ.د. محمد عبد الرحمن خليل', 'نظم وشبكات الحاسبات', 'مأمورية عمل رسمية', '2026-11-20 00:00:00', '2026-11-21 00:00:00', 2, NULL, 'حضور ورشة عمل وزارة التعليم العالي والبحث العلمي لتطوير لوائح كليات ومعاهد التكنولوجيا.', 'د. رانيا ممدوح', NULL, 'موافق عليه', 'أ.د. حسام الشيمي (عميد المعهد)', 'معتمد وفقاً للوائح ونصاب القسم', '2026-11-20 17:06:53', '2026-11-19 17:00:56', '2026-11-20 17:06:53'),
  (2, 'LR-2026-0041', 3, 'HTI-EMP-003', 'د. سامح عبد العظيم إبراهيم', 'الميكاترونكس والأتمتة الصناعية', 'إجازة اعتيادية', '2026-11-22 00:00:00', '2026-11-24 00:00:00', 3, NULL, 'إجازة سنوية اعتيادية لظروف عائلية خاصة.', 'م. أحمد جمال الدين', NULL, 'معلق', NULL, NULL, NULL, '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (3, 'LR-2026-0042', 5, 'HTI-EMP-005', 'م. نورهان خالد رضوان', 'الإدارة الهندسية وتكنولوجيا المعلومات', 'إذن خروج ساعي', '2026-11-19 00:00:00', '2026-11-19 00:00:00', 0, 2, 'إذن ساعي لمدة ساعتين (من 01:30 م إلى 03:30 م) لإنهاء إجراءات التأمين الصحي الحكومي.', 'م. بلال أسامة', NULL, 'موافق عليه', 'أ. محمود عبد الشافي (مدير الموارد البشرية)', 'معتمد وفقاً للرصيد الشهري المتبقي من الأذونات.', '2026-11-19 15:00:56', '2026-11-19 17:00:56', '2026-11-19 17:00:56'),
  (4, 'LR-2026-0043', 7, 'HTI-EMP-007', 'أ. أميرة عادل سليمان', 'الإدارة المالية والخزينة', 'إجازة عارضة', '2026-11-18 00:00:00', '2026-11-18 00:00:00', 1, NULL, 'ظرف قهري مفاجئ استدعى الغياب أمس.', 'أ. فاطمة الزهراء', NULL, 'موافق عليه', 'أ. محمود عبد الشافي (مدير الموارد البشرية)', 'معتمد كإجازة عارضة خصماً من الرصيد القانوني.', '2026-11-18 17:00:56', '2026-11-19 17:00:56', '2026-11-19 17:00:56');

SET FOREIGN_KEY_CHECKS=1;