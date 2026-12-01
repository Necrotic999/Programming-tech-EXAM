terraform {
  required_providers {
    google = {
      source  = "hashicorp/google"
      version = "~> 5.0"
    }
  }

  
   backend "gcs" {
     bucket = "YOUR-TFSTATE-BUCKET"
     prefix = "fop-tax-app"
   }
}

variable "project_id" {
  type = string
}

variable "region" {
  type    = string
  default = "europe-central2"
}

variable "zone" {
  type    = string
  default = "europe-central2-a"
}

variable "image" {
  type        = string
  description = "necrotic999/fop-tax-app:latest"
}

provider "google" {
  project = var.project_id
  region  = var.region
  zone    = var.zone
}

resource "google_compute_firewall" "http" {
  name    = "allow-http-fop-tax-app"
  network = "default"

  allow {
    protocol = "tcp"
    ports    = ["80"]
  }

  source_ranges = ["0.0.0.0/0"]
  target_tags   = ["fop-tax-app"]
}

resource "google_compute_instance" "app" {
  name         = "fop-tax-app"
  machine_type = "e2-micro"
  tags         = ["fop-tax-app"]

  boot_disk {
    initialize_params {
      image = "debian-cloud/debian-12"
    }
  }

  network_interface {
    network = "default"
    access_config {}
  }

  metadata_startup_script = <<-EOT
    #!/bin/bash
    apt-get update
    apt-get install -y docker.io
    systemctl enable --now docker
    docker run -d --restart always --name fop-tax-app -p 80:3000 ${var.image}
  EOT
}

output "app_url" {
  value = "http://${google_compute_instance.app.network_interface[0].access_config[0].nat_ip}/tax?group=2"
}
