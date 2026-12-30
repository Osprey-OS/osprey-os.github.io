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
