const PACKAGES = {
  recon: {
    name: "osprey-recon",
    desc: "Reconnaissance and network discovery meta-package.",
    depends: ["nmap", "rustscan", "masscan", "whois", "bind", "traceroute", "tcpdump", "wireshark-cli", "arp-scan", "netdiscover"],
    optdepends: ["amass", "subfinder", "theharvester", "wireshark-qt"],
  },
  web: {
    name: "osprey-web",
    desc: "Web application security testing meta-package.",
    depends: ["ffuf", "gobuster", "sqlmap", "nikto", "httpx", "nuclei", "curl", "jq"],
    optdepends: ["burpsuite", "zaproxy", "wfuzz", "seclists"],
  },
  reversing: {
    name: "osprey-reversing",
    desc: "Binary analysis and reverse engineering meta-package.",
    depends: ["radare2", "gdb", "ltrace", "strace", "binwalk", "binutils", "patchelf", "checksec", "python"],
    optdepends: ["ghidra", "rizin", "cutter", "imhex"],
  },
  defense: {
    name: "osprey-defense",
    desc: "Purple Team host defense, monitoring, and auditing meta-package.",
    depends: ["audit", "bpf", "libbpf", "lynis", "rkhunter", "aide", "osquery", "suricata", "nftables", "lsof"],
    optdepends: ["yara", "chkrootkit", "zeek", "fail2ban"],
  },
  dory: {
    name: "osprey-dory",
    desc: "Limine + signed UKIs fork of Athena OS's terminal installer (16 desktop environments).",
    depends: ["limine", "limine-mkinitcpio-hook", "limine-snapper-sync", "systemd-ukify", "sbsigntools", "sbctl", "shim-signed", "mokutil", "efibootmgr", "parted"],
    optdepends: ["espeakup", "rhvoice", "rhvoice-voice-slt", "speech-dispatcher"],
  },
};

function renderTab(key) {
  const pkg = PACKAGES[key];
  const container = document.getElementById("tab-content");
  if (!pkg || !container) return;

  container.innerHTML = `
    <div class="tab-meta">
      <h3>${pkg.name}</h3>
      <p>${pkg.desc}</p>
    </div>
    <div class="tool-columns">
      <div>
        <h4>Depends</h4>
        <ul class="tool-list">${pkg.depends.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>
      <div>
        <h4>Optional</h4>
        <ul class="tool-list">${pkg.optdepends.map((t) => `<li>${t}</li>`).join("")}</ul>
      </div>
    </div>
  `;
}

document.querySelectorAll(".tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    renderTab(btn.dataset.tab);
  });
});

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const target = document.getElementById(btn.dataset.copy);
    if (!target) return;
    try {
      await navigator.clipboard.writeText(target.textContent);
      const prev = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1500);
    } catch {
      btn.textContent = "Select & Copy";
    }
  });
});

// Auto-refresh download metadata from Cloudflare R2 when latest.json is live.
(async function loadLatestIso() {
  try {
    const res = await fetch("https://pub-bf67e66a8c2b4b448f0aaf2788965dd3.r2.dev/iso/latest.json", { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.filename) {
      const ver = data.filename.match(/(\d{4}\.\d{2}\.\d{2})/);
      if (ver) {
        const el = document.getElementById("iso-version");
        if (el) el.textContent = ver[1];
      }
      const fn = document.getElementById("iso-filename");
      if (fn) fn.textContent = data.filename;
    }
    if (typeof data.size_bytes === "number" && data.size_bytes > 0) {
      const gb = (data.size_bytes / 1e9).toFixed(2);
      const sz = document.getElementById("iso-size");
      if (sz) sz.textContent = `${gb} GB`;
    }
    if (data.sha256) {
      const sha = document.getElementById("iso-sha256");
      if (sha) sha.textContent = data.sha256;
    }
  } catch {
    // Keep static defaults if latest.json is not live yet or CORS blocks it.
  }
})();
