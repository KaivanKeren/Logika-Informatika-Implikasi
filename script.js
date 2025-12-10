document.getElementById("loanForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const aktif =
    parseInt(document.querySelector('input[name="aktif"]:checked').value) === 1;
  const bebas_denda =
    parseInt(
      document.querySelector('input[name="bebas_denda"]:checked').value
    ) === 1;
  const reservasi =
    parseInt(
      document.querySelector('input[name="reservasi"]:checked').value
    ) === 1;
  const izin_dosen =
    parseInt(
      document.querySelector('input[name="izin_dosen"]:checked').value
    ) === 1;
  const punya_kartu =
    parseInt(
      document.querySelector('input[name="punya_kartu"]:checked').value
    ) === 1;

  const statusList = document.getElementById("statusList");
  statusList.innerHTML = `
                <div class="status-item ${aktif ? "true" : "false"}">
                    <div class="status-label">Status Aktif</div>
                    <div class="status-value ${aktif ? "true" : "false"}">${
    aktif ? "Ya" : "Tidak"
  }</div>
                </div>
                <div class="status-item ${bebas_denda ? "true" : "false"}">
                    <div class="status-label">Bebas Denda</div>
                    <div class="status-value ${
                      bebas_denda ? "true" : "false"
                    }">${bebas_denda ? "Ya" : "Tidak"}</div>
                </div>
                <div class="status-item ${reservasi ? "true" : "false"}">
                    <div class="status-label">Reservasi Online</div>
                    <div class="status-value ${reservasi ? "true" : "false"}">${
    reservasi ? "Ya" : "Tidak"
  }</div>
                </div>
                <div class="status-item ${izin_dosen ? "true" : "false"}">
                    <div class="status-label">Izin Dosen</div>
                    <div class="status-value ${
                      izin_dosen ? "true" : "false"
                    }">${izin_dosen ? "Ya" : "Tidak"}</div>
                </div>
                <div class="status-item ${punya_kartu ? "true" : "false"}">
                    <div class="status-label">Kartu Mahasiswa</div>
                    <div class="status-value ${
                      punya_kartu ? "true" : "false"
                    }">${punya_kartu ? "Ya" : "Tidak"}</div>
                </div>
            `;

  const aturan1 = !aktif || bebas_denda;
  const aturan2 = reservasi || izin_dosen;
  const ingin_laptop = true;
  const aturan3 = !ingin_laptop || punya_kartu;
  const aturan4 = !punya_kartu || aktif;
  const aturan5 = !aktif || !bebas_denda || reservasi;

  const rulesList = document.getElementById("rulesList");
  rulesList.innerHTML = `
                <div class="rule-item ${aturan1 ? "true" : "false"}">
                    <div class="rule-icon ${aturan1 ? "true" : "false"}">✓</div>
                    <div class="rule-text">Aktif → Bebas Denda</div>
                    <div class="rule-status ${aturan1 ? "true" : "false"}">${
    aturan1 ? "Terpenuhi" : "Gagal"
  }</div>
                </div>
                <div class="rule-item ${aturan2 ? "true" : "false"}">
                    <div class="rule-icon ${aturan2 ? "true" : "false"}">✓</div>
                    <div class="rule-text">¬Reservasi → Izin Dosen</div>
                    <div class="rule-status ${aturan2 ? "true" : "false"}">${
    aturan2 ? "Terpenuhi" : "Gagal"
  }</div>
                </div>
                <div class="rule-item ${aturan3 ? "true" : "false"}">
                    <div class="rule-icon ${aturan3 ? "true" : "false"}">✓</div>
                    <div class="rule-text">Ingin Laptop → Bawa Kartu</div>
                    <div class="rule-status ${aturan3 ? "true" : "false"}">${
    aturan3 ? "Terpenuhi" : "Gagal"
  }</div>
                </div>
                <div class="rule-item ${aturan4 ? "true" : "false"}">
                    <div class="rule-icon ${aturan4 ? "true" : "false"}">✓</div>
                    <div class="rule-text">Bawa Kartu → Aktif</div>
                    <div class="rule-status ${aturan4 ? "true" : "false"}">${
    aturan4 ? "Terpenuhi" : "Gagal"
  }</div>
                </div>
                <div class="rule-item ${aturan5 ? "true" : "false"}">
                    <div class="rule-icon ${aturan5 ? "true" : "false"}">✓</div>
                    <div class="rule-text">Aktif → Bebas Denda → Reservasi</div>
                    <div class="rule-status ${aturan5 ? "true" : "false"}">${
    aturan5 ? "Terpenuhi" : "Gagal"
  }</div>
                </div>
            `;

  const semua_aturan = aturan1 && aturan2 && aturan3 && aturan4 && aturan5;
  const finalDecision = document.getElementById("finalDecision");

  if (semua_aturan) {
    finalDecision.className = "final-decision approved";
    finalDecision.innerHTML = `
                    <div class="decision-icon approved">✓</div>
                    <div class="decision-title approved">PEMINJAMAN DISETUJUI</div>
                    <div class="decision-subtitle">Semua persyaratan implikasi telah terpenuhi</div>
                `;
  } else {
    finalDecision.className = "final-decision rejected";
    finalDecision.innerHTML = `
                    <div class="decision-icon rejected">✕</div>
                    <div class="decision-title rejected">PEMINJAMAN DITOLAK</div>
                    <div class="decision-subtitle">Terdapat persyaratan yang tidak terpenuhi</div>
                `;
  }

  document.getElementById("emptyState").style.display = "none";
  document.getElementById("resultSection").classList.add("show");
});
